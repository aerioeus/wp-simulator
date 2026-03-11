import type { SimulationInputs } from '../../simulation/types'
import InputField from './InputField'
import SectionCard from './SectionCard'

interface Props {
  inputs: SimulationInputs
  onChange: <K extends keyof SimulationInputs>(key: K, value: SimulationInputs[K]) => void
}

export default function SupplementarySection({ inputs, onChange }: Props) {
  return (
    <SectionCard title="Zusatzheizung" variant="bordered">
      <InputField
        label="Heizstab Limit (kW)"
        value={inputs.heizstabMax}
        onChange={v => onChange('heizstabMax', v as number)}
        min={0} max={20}
        tooltip="Elektrischer Heizstab, der parallel zur WP betrieben wird, wenn die WP-Leistung nicht ausreicht."
      />
    </SectionCard>
  )
}
