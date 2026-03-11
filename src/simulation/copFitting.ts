import { gelu, getCarnotCop, getMaxCop, getFlatEta } from './math'

interface GeluParams {
  a: number; b: number; c: number; k: number; ts: number
}

interface UParams {
  a: number; b: number; c: number; t_ice: number; maxCop35: number
}

interface EtaTarget {
  tv: number; tq: number; eta: number
}

export function fitGeluParams(targets: EtaTarget[]): GeluParams {
  let bestParams: GeluParams = { a: 0.35, b: 0.0, c: 0.1, k: 0.2, ts: 5.0 }
  if (targets.length === 0) return bestParams

  let bestErr = Infinity

  // Phase 1: 20K random search
  for (let i = 0; i < 20000; i++) {
    const a = 0.2 + Math.random() * 0.3
    const b = -0.005 + Math.random() * 0.01
    const c = 0.01 + Math.random() * 0.4
    const k = 0.05 + Math.random() * 0.4
    const ts = -10.0 + Math.random() * 20.0
    let err = 0
    for (const pt of targets) {
      err += Math.pow((a + b * (pt.tv - 35.0) + c * gelu(k * (pt.tq - ts))) - pt.eta, 2)
    }
    if (err < bestErr) {
      bestErr = err
      bestParams = { a, b, c, k, ts }
    }
  }

  // Phase 2: 15K refinement
  let { a, b, c, k, ts } = bestParams
  for (let i = 0; i < 15000; i++) {
    const a_new = Math.max(0.1, Math.min(0.65, a + (Math.random() - 0.5) * 0.05))
    const b_new = Math.max(-0.01, Math.min(0.01, b + (Math.random() - 0.5) * 0.002))
    const c_new = Math.max(0.01, Math.min(0.6, c + (Math.random() - 0.5) * 0.05))
    const k_new = Math.max(0.01, Math.min(1.0, k + (Math.random() - 0.5) * 0.05))
    const ts_new = ts + (Math.random() - 0.5) * 1.5
    let err = 0
    for (const pt of targets) {
      err += Math.pow((a_new + b_new * (pt.tv - 35.0) + c_new * gelu(k_new * (pt.tq - ts_new))) - pt.eta, 2)
    }
    if (err < bestErr) {
      bestErr = err
      bestParams = { a: a_new, b: b_new, c: c_new, k: k_new, ts: ts_new }
      a = a_new; b = b_new; c = c_new; k = k_new; ts = ts_new
    }
  }

  return bestParams
}

export function findGlobalUParams(dataPoints: number[][]): UParams {
  if (dataPoints.length === 0) return { a: 0.35, b: 0.0, c: 0.002, t_ice: 0.0, maxCop35: 7.0 }

  let bestErr = Infinity
  let bestParams: UParams = { a: 0.35, b: 0.0, c: 0.002, t_ice: 0.0, maxCop35: 7.0 }

  // Phase 1: 30K random
  for (let i = 0; i < 30000; i++) {
    const a = 0.2 + Math.random() * 0.4
    const b = -0.005 + Math.random() * 0.01
    const c = 0.0001 + Math.random() * 0.008
    const t_ice = -4.0 + Math.random() * 8.0
    const maxCop35 = 4.0 + Math.random() * 8.0
    let err = 0
    for (const pt of dataPoints) {
      const tv = pt[0], tq = pt[1], targetCop = pt[2]
      const maxCop = Math.max(2.0, maxCop35 - (tv - 35.0) * 0.12)
      let eta_raw = a + b * (tv - 35.0) + c * Math.pow(tq - t_ice, 2)
      eta_raw = Math.max(0.1, Math.min(0.7, eta_raw))
      const cop_pred = Math.max(1.0, Math.min(maxCop, eta_raw * getCarnotCop(tq, tv)))
      err += Math.pow(cop_pred - targetCop, 2)
    }
    if (err < bestErr) {
      bestErr = err
      bestParams = { a, b, c, t_ice, maxCop35 }
    }
  }

  // Phase 2: 20K refinement
  let { a, b, c, t_ice, maxCop35 } = bestParams
  for (let i = 0; i < 20000; i++) {
    const a_new = Math.max(0.1, Math.min(0.7, a + (Math.random() - 0.5) * 0.05))
    const b_new = Math.max(-0.01, Math.min(0.01, b + (Math.random() - 0.5) * 0.002))
    const c_new = Math.max(0.00005, Math.min(0.015, c + (Math.random() - 0.5) * 0.001))
    const t_ice_new = t_ice + (Math.random() - 0.5) * 1.0
    const maxCop35_new = Math.max(3.0, Math.min(12.0, maxCop35 + (Math.random() - 0.5) * 0.5))
    let err = 0
    for (const pt of dataPoints) {
      const tv = pt[0], tq = pt[1], targetCop = pt[2]
      const maxCop = Math.max(2.0, maxCop35_new - (tv - 35.0) * 0.12)
      let eta_raw = a_new + b_new * (tv - 35.0) + c_new * Math.pow(tq - t_ice_new, 2)
      eta_raw = Math.max(0.1, Math.min(0.7, eta_raw))
      const cop_pred = Math.max(1.0, Math.min(maxCop, eta_raw * getCarnotCop(tq, tv)))
      err += Math.pow(cop_pred - targetCop, 2)
    }
    if (err < bestErr) {
      bestErr = err
      bestParams = { a: a_new, b: b_new, c: c_new, t_ice: t_ice_new, maxCop35: maxCop35_new }
      a = a_new; b = b_new; c = c_new; t_ice = t_ice_new; maxCop35 = maxCop35_new
    }
  }

  return bestParams
}

export function calcCurve(tv: number, etaPts: number[][], lutRange: number[]): { cop: number[]; eta: number[] } {
  const arrCop: number[] = []
  const arrEta: number[] = []
  const maxCop = getMaxCop(tv)
  lutRange.forEach(tq => {
    const tq_calc = Math.min(tq, 15.0)
    const raw_eta = getFlatEta(tq_calc, etaPts)
    const cop = Math.max(1.0, Math.min(maxCop, raw_eta * getCarnotCop(tq_calc, tv)))
    arrCop.push(cop)
    arrEta.push(cop / getCarnotCop(tq, tv))
  })
  return { cop: arrCop, eta: arrEta }
}
