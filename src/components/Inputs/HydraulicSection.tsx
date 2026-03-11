import type { SimulationInputs } from '../../simulation/types'
import InputField from './InputField'
import SectionCard from './SectionCard'

interface Props {
  inputs: SimulationInputs
  onChange: <K extends keyof SimulationInputs>(key: K, value: SimulationInputs[K]) => void
}

export default function HydraulicSection({ inputs, onChange }: Props) {
  return (
    <SectionCard title="Hydraulik (Vorlauf)">
      <div className="grid grid-cols-2 gap-2">
        <InputField
          label="Vorlauftemperatur Max"
          value={inputs.vlMax}
          onChange={v => onChange('vlMax', v as number)}
          tooltip="Richtwerte: Fußbodenheizung 30-35°C, moderne Heizkörper 45-50°C, alte Heizkörper 55-65°C."
        />
        <InputField
          label="Vorlauftemperatur Min"
          value={inputs.vlMin}
          onChange={v => onChange('vlMin', v as number)}
          tooltip="Typisch 25-30°C. Untere Grenze der Heizkurve."
        />
      </div>
      <InputField
        label="Warmwasser Temp im Speicher(°C)"
        value={inputs.wwTemp}
        onChange={v => onChange('wwTemp', v as number)}
        tooltip="45-52°C typisch. Jedes Grad kostet 2-3% Effizienz."
      />
    </SectionCard>
  )
}
