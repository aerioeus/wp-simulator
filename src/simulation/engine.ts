import type { SimulationInputs, SimulationResults, WpData, AggregatedResults, MonthlyData, WeatherDataPoint } from './types'
import { interp, calculateDewPoint, getCarnotCop, parseTextAreaPoints, parseCopData } from './math'
import { fitGeluParams, calcCurve } from './copFitting'

export interface SimulationOutput {
  results: SimulationResults
  wpData: WpData
  aggregated: AggregatedResults
  monthly: MonthlyData[]
  rawCopData: number[][]
}

export function runSimulation(inputs: SimulationInputs, weatherData: WeatherDataPoint[]): SimulationOutput {
  if (weatherData.length === 0) throw new Error('No weather data')

  const {
    jahresverbrauch, wirkungsgrad, heizgrenze, nat, raumTemp,
    wwAnteil, vlMax, vlMin, wwTemp, heizstabMax,
    nachtAktiv, nachtStart, nachtEnde, nachtDeltaT,
    preisStrom, preisAlt
  } = inputs

  const lutRange: number[] = []
  for (let t = -25; t <= 40; t += 0.5) lutRange.push(t)

  // Parse curves
  const raw_p_max = parseTextAreaPoints(inputs.rawPMax)
  const raw_p_min = parseTextAreaPoints(inputs.rawPMin)
  const raw_cop_data = parseCopData(inputs.rawCopData)

  // Power curves
  const p35_vals = lutRange.map(t => interp(t, raw_p_max.map(p => p[0]), raw_p_max.map(p => p[1])))
  const p_min_vals = raw_p_min.length > 0
    ? lutRange.map(t => interp(t, raw_p_min.map(p => p[0]), raw_p_min.map(p => p[1])))
    : p35_vals.map(v => v * 0.25)

  // Eta points for COP curve fitting
  const etaPoints35 = raw_cop_data
    .filter(p => Math.abs(p[0] - 35) < 5)
    .map(p => [p[1], p[2] / getCarnotCop(p[1], p[0])] as [number, number])
    .sort((a, b) => a[0] - b[0])

  const etaPoints55 = raw_cop_data
    .filter(p => Math.abs(p[0] - 55) < 5)
    .map(p => [p[1], p[2] / getCarnotCop(p[1], p[0])] as [number, number])
    .sort((a, b) => a[0] - b[0])

  // GELU fitting (for future use, matches original)
  const targets = raw_cop_data.map(p => ({
    tv: p[0], tq: p[1], eta: p[2] / getCarnotCop(p[1], p[0])
  }))
  fitGeluParams(targets)

  // COP curves
  const g35 = calcCurve(35, etaPoints35, lutRange)
  const g55 = calcCurve(55, etaPoints55, lutRange)

  const wpData: WpData = {
    t: lutRange,
    p35: p35_vals,
    p55: p35_vals.map(v => v * 0.92),
    p35Min: p_min_vals,
    p55Min: p_min_vals,
    c35: g35.cop,
    c55: g55.cop,
    eta35: g35.eta,
    eta55: g55.eta,
    pMaxCustom: lutRange.map((t, i) => {
      const vl = t < heizgrenze
        ? Math.min(vlMax, Math.max(vlMin, vlMin + ((vlMax - vlMin) / (heizgrenze - nat)) * (heizgrenze - t)))
        : vlMin
      const f = vl <= 35 ? 0 : (vl >= 55 ? 1 : (vl - 35) / 20)
      return p35_vals[i] + f * (p35_vals[i] * 0.92 - p35_vals[i])
    })
  }

  // Heating load per degree
  const heatingDegrees = weatherData.reduce((acc, d) => d.t < heizgrenze ? acc + (heizgrenze - d.t) : acc, 0)
  const load_per_k = heatingDegrees > 0 ? (jahresverbrauch * wirkungsgrad * (1 - wwAnteil / 100.0)) / heatingDegrees : 0
  const ww_last_h = (jahresverbrauch * wirkungsgrad * wwAnteil / 100.0) / 8760.0

  // Results arrays
  const res: SimulationResults = {
    t: [], load: [], cop: [], th: [], el: [], stab: [],
    deficit: [], icing: [], cycling: [], pMax: [], pMin: [], tp: [], rh: [],
    plotNat: nat, plotHeizgrenze: heizgrenze, plotLoadNat: 0, plotLoadHg: ww_last_h,
    bivT: null, bivP: null
  }

  let icingHours = 0
  let cyclingHoursCount = 0
  let totalHeatingHours = 0
  let t_avg = 5.0

  for (let i = 0; i < 8760; i++) {
    const w = weatherData[i]
    const t_a = w.t, rh = w.rh, tp = calculateDewPoint(t_a, rh), hour = i % 24
    t_avg = t_avg * 0.96 + t_a * 0.04

    let isNight = false
    if (nachtAktiv) {
      isNight = nachtStart > nachtEnde
        ? (hour >= nachtStart || hour < nachtEnde)
        : (hour >= nachtStart && hour < nachtEnde)
    }

    let l_h = 0, vl = wwTemp
    if (t_avg < heizgrenze) {
      l_h = Math.max(0, (heizgrenze - t_a) * load_per_k)
      const steigung = (vlMax - vlMin) / (heizgrenze - nat)
      vl = vlMin + steigung * (heizgrenze - t_a)
      if (isNight) {
        l_h *= Math.max(0.0, (raumTemp - nachtDeltaT) - t_a) / Math.max(0.1, raumTemp - t_a)
        vl -= steigung * nachtDeltaT * 1.5
      }
      vl = Math.min(vlMax, Math.max(vlMin, vl))
    }

    const l_ges = l_h + ww_last_h
    const f_vl = vl <= 35 ? 0 : (vl >= 55 ? 1 : (vl - 35) / 20)
    const p_max_avail = interp(t_a, wpData.t, wpData.p35) + f_vl * (interp(t_a, wpData.t, wpData.p55) - interp(t_a, wpData.t, wpData.p35))
    const p_min_avail = interp(t_a, wpData.t, wpData.p35Min) + f_vl * (interp(t_a, wpData.t, wpData.p55Min) - interp(t_a, wpData.t, wpData.p35Min))

    let isIcing = 0, penalty = 1.0
    if (l_ges > p_min_avail * 1.2) {
      const loadFactor = p_max_avail > 0 ? Math.min(1.0, l_ges / p_max_avail) : 1.0
      const tEvap = t_a - (0.5 + 3.0 * loadFactor)
      if (tEvap < -0.5 && tEvap < tp && rh > 88 && t_a >= -4 && t_a <= 3) {
        isIcing = 1
        icingHours++
        penalty = 1.0 - 0.15 * loadFactor
      }
    }

    if (l_h > 0.1) {
      totalHeatingHours++
      if (l_ges < p_min_avail) cyclingHoursCount++
    }

    const cop_real = (interp(t_a, wpData.t, wpData.c35) + f_vl * (interp(t_a, wpData.t, wpData.c55) - interp(t_a, wpData.t, wpData.c35))) * penalty
    let p_th = 0, p_el = 0, stab = 0, deficit = 0
    if (l_ges > 0.001) {
      if (p_max_avail >= l_ges) {
        p_th = l_ges
        p_el = l_ges / cop_real
      } else {
        p_th = p_max_avail
        p_el = p_max_avail / cop_real
        stab = Math.min(l_ges - p_max_avail, heizstabMax)
        deficit = (l_ges - p_max_avail) - stab
      }
    }

    res.t.push(t_a); res.rh.push(rh); res.tp.push(tp); res.load.push(l_ges)
    res.cop.push(cop_real); res.th.push(p_th); res.el.push(p_el); res.stab.push(stab)
    res.deficit.push(deficit); res.icing.push(isIcing); res.cycling.push(0)
    res.pMax.push(p_max_avail); res.pMin.push(p_min_avail)
  }

  // Aggregation
  const sumTh = res.th.reduce((a, b) => a + b, 0) + res.stab.reduce((a, b) => a + b, 0)
  const sumEl = res.el.reduce((a, b) => a + b, 0) + res.stab.reduce((a, b) => a + b, 0)
  const hoursDeficit = res.deficit.filter(d => d > 0.1).length
  const deficitKwh = res.deficit.reduce((a, b) => a + b, 0)

  // Design test at NAT
  const load_at_nat = (heizgrenze - nat) * load_per_k + ww_last_h
  const vl_nat = Math.min(vlMax, Math.max(vlMin, vlMax))
  const f_vl_nat = vl_nat <= 35 ? 0 : (vl_nat >= 55 ? 1 : (vl_nat - 35) / 20)
  const p_max_nat = interp(nat, wpData.t, wpData.p35) + f_vl_nat * (interp(nat, wpData.t, wpData.p55) - interp(nat, wpData.t, wpData.p35))

  res.plotLoadNat = load_at_nat

  // Bivalent point
  let bivalenzT: number | null = null
  let bivalenzP: number | null = null
  let bivalenzText = 'Keiner'

  for (let t = heizgrenze; t >= -25; t -= 0.1) {
    const current_load = (heizgrenze - t) * load_per_k + ww_last_h
    let idx = wpData.t.findIndex(val => val >= t)
    if (idx === -1) idx = 0
    const current_p_max = wpData.pMaxCustom[idx]
    if (current_load > current_p_max) {
      bivalenzT = t
      bivalenzP = current_load
      bivalenzText = t.toFixed(1) + ' \u00b0C'
      break
    }
  }

  res.bivT = bivalenzT
  res.bivP = bivalenzP

  const cyclingPct = totalHeatingHours > 0 ? (cyclingHoursCount / totalHeatingHours) * 100 : 0
  const kostenWP = sumEl * preisStrom
  const kostenAlt = jahresverbrauch * preisAlt
  const stabPct = sumTh > 0 ? (res.stab.reduce((a, b) => a + b, 0) / sumTh) * 100 : 0

  const aggregated: AggregatedResults = {
    jaz: sumEl > 0 ? sumTh / sumEl : 0,
    sumEl, sumTh, stabPct, icingHours, cyclingPct,
    hoursDeficit, deficitKwh, loadAtNat: load_at_nat, pMaxNat: p_max_nat,
    bivalenzT, bivalenzP, bivalenzText,
    kostenWP, kostenAlt, ersparnis: kostenAlt - kostenWP
  }

  // Monthly breakdown
  const monthNames = ['Jan', 'Feb', 'M\u00e4r', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez']
  const monthData = monthNames.map(() => ({ th: 0, el: 0, ic: 0 }))

  for (let i = 0; i < 8760; i++) {
    const mIdx = new Date(2023, 0, 1, i).getMonth()
    monthData[mIdx].th += res.th[i] + res.stab[i]
    monthData[mIdx].el += res.el[i] + res.stab[i]
    monthData[mIdx].ic += res.icing[i]
  }

  const monthly: MonthlyData[] = monthData.map((v, i) => ({
    month: monthNames[i],
    th: Math.round(v.th),
    el: Math.round(v.el),
    jaz: v.el > 0 ? v.th / v.el : 0,
    cost: Math.round(v.el * preisStrom),
    icing: v.ic
  }))

  return { results: res, wpData, aggregated, monthly, rawCopData: raw_cop_data }
}
