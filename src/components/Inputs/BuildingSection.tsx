import type { SimulationInputs } from '../../simulation/types'
import InputField from './InputField'
import SectionCard from './SectionCard'

interface Props {
  inputs: SimulationInputs
  onChange: <K extends keyof SimulationInputs>(key: K, value: SimulationInputs[K]) => void
}

export default function BuildingSection({ inputs, onChange }: Props) {
  return (
    <SectionCard title="Gebäude & Heizlast">
      <InputField
        label="Wärmeverbrauch (Warmwasser + Raum) (kWh/a)"
        value={inputs.jahresverbrauch}
        onChange={v => onChange('jahresverbrauch', v as number)}
        tooltip="Der bisherige Jahresverbrauch deiner Öl- oder Gasheizung (z.B. Ölmenge × 10 kWh oder Gasverbrauch in kWh). Dieser Wert ist die Grundlage für die Berechnung der Heizlast."
      />
      <InputField
        label="Wirkungsgrad alte Heizung (0.8-1.0)"
        value={inputs.wirkungsgrad}
        onChange={v => onChange('wirkungsgrad', v as number)}
        min={0.8} max={1.0} step={0.01}
        tooltip="Jahresnutzungsgrad der alten Heizung. Öl-Heizwert: ~0.85, Gas-Brennwert: ~0.95."
      />
      <InputField
        label="WW Anteil des Wärmeverbrauchs (%)"
        value={inputs.wwAnteil}
        onChange={v => onChange('wwAnteil', v as number)}
        min={5} max={40}
      />
      <InputField
        label="Heizgrenze (°C)"
        value={inputs.heizgrenze}
        onChange={v => onChange('heizgrenze', v as number)}
        tooltip="Außentemperatur, ab der geheizt wird. Typisch: 15°C für gut gedämmte, 18°C für schlecht gedämmte Gebäude."
      />
      <InputField
        label="NAT - Normaußentemperatur (°C)"
        value={inputs.nat}
        onChange={v => onChange('nat', v as number)}
        tooltip="Kälteste Auslegungstemperatur für dein Gebiet. Wird zur Dimensionierung der Heizung verwendet."
      />
      <InputField
        label="Raum Soll (°C)"
        value={inputs.raumTemp}
        onChange={v => onChange('raumTemp', v as number)}
      />
    </SectionCard>
  )
}
