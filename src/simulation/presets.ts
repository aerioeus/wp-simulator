import type { WpPreset, ClimateProfile } from './types'

export const WP_PRESETS: Record<string, WpPreset> = {
  aira_6: { p_max: "-7, 6.0\n2, 7\n7, 9.5", cop_data: "35, -7, 2.5\n35, 2, 3.69\n35, 7, 4.52\n35, 12, 6.4\n55, -7, 1.75" },
  aira_8: { p_max: "-7, 8.0\n2, 10\n7, 12", cop_data: "35, -7, 2.4\n35, 2, 3.58\n35, 7, 4.73\n35, 12, 6.46\n55, -7, 1.75" },
  aira_12: { p_max: "-7, 12.0\n2, 13.0\n7, 16.0", cop_data: "35, -7, 2.23\n35, 2, 3.36\n35, 7, 4.94\n35, 12, 6.38\n55, -7, 1.56" },
  pana_l5: { p_max: "-7, 5.0\n2, 5.0\n7, 5.0", cop_data: "35, -7, 3.01\n35, 2, 3.52\n35, 7, 5.05\n55, -7, 2.12\n55, 2, 2.34\n55, 7, 3.07" },
  pana_l7: { p_max: "-7, 5.8\n2, 6.85\n7, 7.0", cop_data: "35, -7, 3.01\n35, 2, 3.43\n35, 7, 4.93\n55, -7, 2.12\n55, 2, 2.34\n55, 7, 2.98" },
  pana_l9: { p_max: "-7, 7.0\n2, 7.0\n7, 9.0", cop_data: "35, -7, 2.8\n35, 2, 3.41\n35, 7, 4.55\n55, -7, 2.13\n55, 2, 2.41\n55, 7, 3.03" },
  wolf_cha07: { p_min: "-7, 2.4\n2, 2.2\n7, 2.8", p_max: "-7, 6.8\n2, 7.0\n7, 7.0", cop_data: "35, -7, 2.73\n35, 2, 4.54\n35, 7, 5.47\n35, 10, 5.88\n55, -7, 2.02" },
  wolf_cha10: { p_min: "-7, 2.3\n2, 2.2\n7, 2.8", p_max: "-7, 9.8\n2, 10.0\n7, 10.0", cop_data: "35, -7, 2.88\n35, 2, 4.65\n35, 7, 5.72\n35, 10, 6.05\n55, -7, 2.06" },
  vaillant_35: { p_min: "-7, 1.89\n2, 1.89\n7, 1.39", p_max: "-7, 5.01\n2, 5.52\n7, 6.78", cop_data: "35, -7, 3.04\n35, 2, 4.07\n35, 7, 4.92\n55, -7, 2.14\n55, 2, 2.57\n55, 7, 2.92" },
  vaillant_55: { p_min: "-7, 1.89\n2, 1.89\n7, 1.39", p_max: "-7, 5.88\n2, 6.28\n7, 7.2", cop_data: "35, -7, 2.67\n35, 2, 4.07\n35, 7, 4.92\n55, -7, 2.17\n55, 2, 2.57\n55, 7, 2.92" },
  vaillant_75: { p_min: "-7, 2.55\n2, 2.55\n7, 1.93", p_max: "-7, 7.25\n2, 8.03\n7, 9.51", cop_data: "35, -7, 2.67\n35, 2, 4.07\n35, 7, 4.92\n55, -7, 2.13\n55, 2, 2.52\n55, 7, 2.82" },
  lambda_10L: { p_min: "-7, 1.1\n2, 1.7\n7, 2.1", p_max: "-7, 8.5\n2, 10.9\n7, 13.7", cop_data: "35, -7, 3.39\n35, 2, 5.21\n35, 7, 6.02\n55, -7, 2.42\n55, 7, 3.68" },
  lambda_15L: { p_min: "-7, 3.9\n2, 4.5\n7, 5.1", p_max: "-7, 15.3\n2, 15.7\n7, 20.4", cop_data: "35, -7, 3.83\n35, 2, 5.11\n35, 7, 5.89\n55, -7, 2.71\n55, 7, 3.47" },
  lambda_20L: { p_min: "-7, 4.6\n2, 5.6\n7, 6.7", p_max: "-7, 20.8\n2, 25.1\n7, 28.3", cop_data: "35, -7, 3.7\n35, 2, 5.04\n35, 7, 5.74\n55, -7, 2.62\n55, 7, 3.69" },
  lambda_35L: { p_min: "-7, 6.1\n2, 7.0\n7, 8.5", p_max: "-7, 34.1\n2, 37.7\n7, 40.0", cop_data: "35, -7, 3.53\n35, 2, 5.21\n35, 7, 6.01\n55, -7, 2.59\n55, 7, 3.86" }
}

export const CLIMATE_PROFILES: Record<string, ClimateProfile> = {
  hamburg: { name: 'Hamburg', avg: 9.8, amp: 16.0, phase: 0 },
  berlin: { name: 'Berlin', avg: 10.3, amp: 19.5, phase: 0 },
  koeln: { name: 'Koeln', avg: 11.2, amp: 15.5, phase: 0 },
  frankfurt: { name: 'Frankfurt', avg: 10.8, amp: 18.0, phase: 0 },
  muenchen: { name: 'Muenchen', avg: 9.5, amp: 21.0, phase: 0 },
  hof: { name: 'Hof', avg: 7.2, amp: 20.0, phase: 0 },
  garmisch: { name: 'Garmisch', avg: 3.8, amp: 14.0, phase: 0 }
}

export const CITY_CSV_MAP: Record<string, string> = {
  hamburg: 'Hamburg.csv', berlin: 'Berlin.csv', koeln: 'Koeln.csv',
  frankfurt: 'Frankfurt.csv', muenchen: 'Muenchen.csv', hof: 'Hof.csv',
  garmisch: 'GarmischPartenkirchen.csv'
}

export const PRESET_OPTIONS = [
  { value: 'custom', label: '-- Benutzerdefiniert --' },
  { value: 'aira_6', label: '6 kW HPO-AW-6-230V-1.0' },
  { value: 'aira_8', label: '8 kW HPO-AW-8-230V-1.0' },
  { value: 'aira_12', label: '12kW HPO-AW-12-400V-1.0' },
  { value: 'pana_l5', label: 'Aquarea L 5kW (ADC05L6E5AN)' },
  { value: 'pana_l7', label: 'Aquarea L 7kW (ADC07L6E5AN)' },
  { value: 'pana_l9', label: 'Aquarea L 9kW (ADC09L6E5AN)' },
  { value: 'wolf_cha07', label: 'Wolf CHA-07' },
  { value: 'wolf_cha10', label: 'Wolf CHA-10' },
  { value: 'vaillant_35', label: 'aroTHERM plus VWL35/8.1' },
  { value: 'vaillant_55', label: 'aroTHERM plus VWL55/8.1' },
  { value: 'vaillant_75', label: 'aroTHERM plus VWL75/8.1' },
  { value: 'lambda_10L', label: 'EU10L' },
  { value: 'lambda_15L', label: 'EU15L' },
  { value: 'lambda_20L', label: 'EU20L' },
  { value: 'lambda_35L', label: 'EU35L' }
]

export const LOCATION_OPTIONS = [
  { value: 'hamburg', label: 'Hamburg (20095)' },
  { value: 'berlin', label: 'Berlin (10115)' },
  { value: 'koeln', label: 'Koeln (50667)' },
  { value: 'frankfurt', label: 'Frankfurt (60311)' },
  { value: 'muenchen', label: 'Muenchen (80331)' },
  { value: 'hof', label: 'Hof (95028)' },
  { value: 'garmisch', label: 'Garmisch (82467)' }
]
