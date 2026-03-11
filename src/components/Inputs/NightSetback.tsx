import type { SimulationInputs } from '../../simulation/types'
import InputField from './InputField'
import SectionCard from './SectionCard'

interface Props {
  inputs: SimulationInputs
  onChange: <K extends keyof SimulationInputs>(key: K, value: SimulationInputs[K]) => void
}

export default function NightSetback({ inputs, onChange }: Props) {
  return (
    <SectionCard title="Nachtabsenkung">
      <div className="mb-2 flex items-center justify-between">
        <label htmlFor="nachtAktiv" className="text-xs text-gray-600 flex items-center gap-1">
          Nachtabsenkung
          <span className="inline-flex items-center justify-center w-3.5 h-3.5 text-[9px] bg-gray-200 text-gray-500 rounded-full cursor-help">?</span>
        </label>
        <input
          type="checkbox"
          id="nachtAktiv"
          checked={inputs.nachtAktiv}
          onChange={e => onChange('nachtAktiv', e.target.checked)}
          className="rounded"
        />
      </div>
      <div className={inputs.nachtAktiv ? '' : 'opacity-50 pointer-events-none'}>
        <div className="grid grid-cols-2 gap-2">
          <InputField label="Start (h)" value={inputs.nachtStart} onChange={v => onChange('nachtStart', v as number)} min={0} max={23} />
          <InputField label="Ende (h)" value={inputs.nachtEnde} onChange={v => onChange('nachtEnde', v as number)} min={0} max={23} />
        </div>
        <InputField label="Absenkung Delta (K)" value={inputs.nachtDeltaT} onChange={v => onChange('nachtDeltaT', v as number)} min={0} max={10} step={0.5} />
      </div>
    </SectionCard>
  )
}
