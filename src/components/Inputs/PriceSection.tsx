import type { SimulationInputs } from '../../simulation/types'
import InputField from './InputField'
import SectionCard from './SectionCard'

interface Props {
  inputs: SimulationInputs
  onChange: <K extends keyof SimulationInputs>(key: K, value: SimulationInputs[K]) => void
}

export default function PriceSection({ inputs, onChange }: Props) {
  return (
    <SectionCard title="Preise & Vergleich" variant="bordered">
      <InputField
        label="Strompreis (€/kWh)"
        value={inputs.preisStrom}
        onChange={v => onChange('preisStrom', v as number)}
        min={0.1} max={0.5} step={0.01}
        tooltip="Spezieller WP-Stromtarif oft günstiger als Normaltarif."
      />
      <InputField
        label="Gas/Öl Preis (€/kWh)"
        value={inputs.preisAlt}
        onChange={v => onChange('preisAlt', v as number)}
        step={0.01}
        tooltip="Preis pro kWh für Gas oder Heizöl."
      />
    </SectionCard>
  )
}
