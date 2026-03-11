import { useState } from 'react'
import type { SimulationInputs } from '../../simulation/types'
import { WP_PRESETS, PRESET_OPTIONS } from '../../simulation/presets'

interface Props {
  inputs: SimulationInputs
  onChange: <K extends keyof SimulationInputs>(key: K, value: SimulationInputs[K]) => void
}

export default function HeatPumpSpec({ inputs, onChange }: Props) {
  const [selectedPreset, setSelectedPreset] = useState('wolf_cha07')
  const [showTooltipMax, setShowTooltipMax] = useState(false)
  const [showTooltipMin, setShowTooltipMin] = useState(false)
  const [showTooltipCop, setShowTooltipCop] = useState(false)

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

  const TooltipIcon = ({ show, onEnter, onLeave, tip }: { show: boolean; onEnter: () => void; onLeave: () => void; tip: string }) => (
    <span
      className="relative inline-flex items-center justify-center w-4 h-4 text-[10px] bg-gray-300 text-gray-600 rounded-full cursor-help flex-shrink-0"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      ?
      {show && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-[220px] bg-gray-800 text-white text-[11px] leading-snug p-2 rounded shadow-lg z-50">
          {tip}
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-800" />
        </div>
      )}
    </span>
  )

  return (
    <div className="mb-5">
      <h3 className="text-base font-bold text-gray-800 mb-3">WP Kennfeld</h3>

      <div className="mb-3">
        <div className="text-xs text-green-600 font-medium mb-1 flex items-center gap-1">
          <span>&#x1F4CB;</span> Modell Vorlage
        </div>
        <select
          value={selectedPreset}
          onChange={e => applyPreset(e.target.value)}
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
        >
          {PRESET_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      <p className="text-[11px] text-gray-400 mb-3">Format: Temp,Wert (Neue Zeile für neuen Punkt)</p>

      <div className="mb-3">
        <label className="block text-[13px] font-semibold text-gray-700 mb-1 flex items-center gap-1">
          Max Leistung (kW)
          <TooltipIcon show={showTooltipMax} onEnter={() => setShowTooltipMax(true)} onLeave={() => setShowTooltipMax(false)} tip="Maximale thermische Leistung bei verschiedenen Außentemperaturen." />
        </label>
        <textarea
          value={inputs.rawPMax}
          onChange={e => { onChange('rawPMax', e.target.value); setSelectedPreset('custom') }}
          rows={3}
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg font-mono focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
        />
      </div>

      <div className="mb-3">
        <label className="block text-[13px] font-semibold text-gray-700 mb-1 flex items-center gap-1">
          Min Leistung (kW)
          <TooltipIcon show={showTooltipMin} onEnter={() => setShowTooltipMin(true)} onLeave={() => setShowTooltipMin(false)} tip="Minimale Modulationsleistung. Wichtig für Taktungsberechnung." />
        </label>
        <textarea
          value={inputs.rawPMin}
          onChange={e => { onChange('rawPMin', e.target.value); setSelectedPreset('custom') }}
          rows={3}
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg font-mono focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
        />
      </div>

      <div className="mb-3">
        <label className="block text-[13px] font-semibold text-gray-700 mb-1 flex items-center gap-1">
          COP Kennfeld (VL, AT, COP)
          <TooltipIcon show={showTooltipCop} onEnter={() => setShowTooltipCop(true)} onLeave={() => setShowTooltipCop(false)} tip="Leistungszahl bei verschiedenen Vorlauf- und Außentemperaturen." />
        </label>
        <textarea
          value={inputs.rawCopData}
          onChange={e => { onChange('rawCopData', e.target.value); setSelectedPreset('custom') }}
          rows={6}
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg font-mono focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
        />
      </div>
    </div>
  )
}
