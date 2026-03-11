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
      <div className="mb-2 flex items-center gap-2">
        <input
          type="checkbox"
          id="nachtAktiv"
          checked={inputs.nachtAktiv}
          onChange={e => onChange('nachtAktiv', e.target.checked)}
          className="rounded"
        />
        <label htmlFor="nachtAktiv" className="text-sm text-gray-700">Nachtabsenkung aktivieren</label>
      </div>
      <div className={inputs.nachtAktiv ? '' : 'opacity-50 pointer-events-none'}>
        <InputField label="Start (h)" value={inputs.nachtStart} onChange={v => onChange('nachtStart', v as number)} min={0} max={23} />
        <InputField label="Ende (h)" value={inputs.nachtEnde} onChange={v => onChange('nachtEnde', v as number)} min={0} max={23} />
        <InputField label="Absenkung Delta (K)" value={inputs.nachtDeltaT} onChange={v => onChange('nachtDeltaT', v as number)} min={0} max={10} step={0.5} />
      </div>
    </SectionCard>
  )
}
