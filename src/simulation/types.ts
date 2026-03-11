export interface WeatherDataPoint {
  t: number
  rh: number
  idx: number
  year: number | string
}

export interface SimulationInputs {
  jahresverbrauch: number
  wirkungsgrad: number
  wwAnteil: number
  heizgrenze: number
  nat: number
  raumTemp: number
  preisStrom: number
  preisAlt: number
  vlMax: number
  vlMin: number
  wwTemp: number
  heizstabMax: number
  nachtAktiv: boolean
  nachtStart: number
  nachtEnde: number
  nachtDeltaT: number
  rawPMax: string
  rawPMin: string
  rawCopData: string
}

export interface SimulationResults {
  t: number[]
  load: number[]
  cop: number[]
  th: number[]
  el: number[]
  stab: number[]
  deficit: number[]
  icing: number[]
  cycling: number[]
  pMax: number[]
  pMin: number[]
  tp: number[]
  rh: number[]
  plotNat: number
  plotHeizgrenze: number
  plotLoadNat: number
  plotLoadHg: number
  bivT: number | null
  bivP: number | null
}

export interface WpData {
  t: number[]
  p35: number[]
  p55: number[]
  p35Min: number[]
  p55Min: number[]
  c35: number[]
  c55: number[]
  eta35: number[]
  eta55: number[]
  pMaxCustom: number[]
}

export interface AggregatedResults {
  jaz: number
  sumEl: number
  sumTh: number
  stabPct: number
  icingHours: number
  cyclingPct: number
  hoursDeficit: number
  deficitKwh: number
  loadAtNat: number
  pMaxNat: number
  bivalenzT: number | null
  bivalenzP: number | null
  bivalenzText: string
  kostenWP: number
  kostenAlt: number
  ersparnis: number
}

export interface MonthlyData {
  month: string
  th: number
  el: number
  jaz: number
  cost: number
  icing: number
}

export interface WpPreset {
  p_max: string
  p_min?: string
  cop_data: string
}

export interface ClimateProfile {
  name: string
  avg: number
  amp: number
  phase: number
}

export const DEFAULT_INPUTS: SimulationInputs = {
  jahresverbrauch: 20000,
  wirkungsgrad: 0.85,
  wwAnteil: 15,
  heizgrenze: 15,
  nat: -7,
  raumTemp: 21,
  preisStrom: 0.30,
  preisAlt: 0.12,
  vlMax: 50,
  vlMin: 25,
  wwTemp: 50,
  heizstabMax: 6,
  nachtAktiv: false,
  nachtStart: 22,
  nachtEnde: 6,
  nachtDeltaT: 3,
  rawPMax: "-7, 6.8\n2, 7.0\n7, 7.0",
  rawPMin: "-7, 2.4\n2, 2.2\n7, 2.8",
  rawCopData: "35, -7, 2.73\n35, 2, 4.54\n35, 7, 5.47\n35, 10, 5.88\n55, -7, 2.02"
}
