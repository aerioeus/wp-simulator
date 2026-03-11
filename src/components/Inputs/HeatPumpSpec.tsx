import { useState } from 'react'
import type { SimulationInputs } from '../../simulation/types'
import { WP_PRESETS, PRESET_OPTIONS } from '../../simulation/presets'
import SectionCard from './SectionCard'

interface Props {
  inputs: SimulationInputs
  onChange: <K extends keyof SimulationInputs>(key: K, value: SimulationInputs[K]) => void
}

export default function HeatPumpSpec({ inputs, onChange }: Props) {
  const [selectedPreset, setSelectedPreset] = useState('wolf_cha07')

  const applyPreset = (val: string) => {
    setSelectedPreset(val)
    if (val === 'custom') return
    const data = WP_PRESETS[val]
    if (data) {
      onChange('rawPMax', data.p_max)
      onChange('rawPMin', data.p_min || '')
      onChange('rawCopData', data.cop_data)
    }
  }

  return (
    <SectionCard title="WP Kennfeld">
      <div className="mb-3">
        <label className="block text-xs text-gray-600 mb-0.5">Modell Vorlage</label>
        <select
          value={selectedPreset}
          onChange={e => applyPreset(e.target.value)}
          className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          {PRESET_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      <div className="mb-2">
        <label className="block text-xs text-gray-600 mb-0.5">Max Leistung (kW) — Format: Temp, Wert</label>
        <textarea
          value={inputs.rawPMax}
          onChange={e => { onChange('rawPMax', e.target.value); setSelectedPreset('custom') }}
          rows={3}
          placeholder={"-7, 6.8\n2, 7.0\n7, 7.0"}
          className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md font-mono focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      <div className="mb-2">
        <label className="block text-xs text-gray-600 mb-0.5">Min Leistung (kW) — Optional</label>
        <textarea
          value={inputs.rawPMin}
          onChange={e => { onChange('rawPMin', e.target.value); setSelectedPreset('custom') }}
          rows={3}
          placeholder="Optional"
          className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md font-mono focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      <div className="mb-2">
        <label className="block text-xs text-gray-600 mb-0.5">COP Kennfeld (VL, AT, COP)</label>
        <textarea
          value={inputs.rawCopData}
          onChange={e => { onChange('rawCopData', e.target.value); setSelectedPreset('custom') }}
          rows={5}
          placeholder={"35, -7, 2.80\n35, 2, 3.41\n35, 7, 4.55\n55, -7, 2.13"}
          className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md font-mono focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>
    </SectionCard>
  )
}
