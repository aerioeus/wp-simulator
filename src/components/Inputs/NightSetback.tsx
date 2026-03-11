import type { SimulationInputs } from '../../simulation/types'
import InputField from './InputField'

interface Props {
  inputs: SimulationInputs
  onChange: <K extends keyof SimulationInputs>(key: K, value: SimulationInputs[K]) => void
}

export default function NightSetback({ inputs, onChange }: Props) {
  return (
    <div className="mb-5 border border-gray-200 rounded-lg p-4 border-l-4 border-l-blue-200 bg-white">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold text-gray-800 flex items-center gap-1">
          Nachtabsenkung
          <span className="inline-flex items-center justify-center w-4 h-4 text-[10px] bg-gray-300 text-gray-600 rounded-full cursor-help">?</span>
        </h3>
        <input
          type="checkbox"
          id="nachtAktiv"
          checked={inputs.nachtAktiv}
          onChange={e => onChange('nachtAktiv', e.target.checked)}
          className="rounded w-4 h-4"
        />
      </div>
      <div className={inputs.nachtAktiv ? '' : 'opacity-40 pointer-events-none'}>
        <div className="grid grid-cols-2 gap-3">
          <InputField label="Start (h)" value={inputs.nachtStart} onChange={v => onChange('nachtStart', v as number)} min={0} max={23} />
          <InputField label="Ende (h)" value={inputs.nachtEnde} onChange={v => onChange('nachtEnde', v as number)} min={0} max={23} />
        </div>
        <InputField label="Absenkung Delta (K)" value={inputs.nachtDeltaT} onChange={v => onChange('nachtDeltaT', v as number)} min={0} max={10} step={0.5} tooltip="Nachtabsenkung in Kelvin." />
      </div>
    </div>
  )
}
