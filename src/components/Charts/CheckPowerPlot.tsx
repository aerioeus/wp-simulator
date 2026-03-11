import type { WpData } from '../../simulation/types'
import PlotlyChart from './PlotlyChart'

interface Props { wpData: WpData }

export default function CheckPowerPlot({ wpData }: Props) {
  return <PlotlyChart data={[
    { x: wpData.t, y: wpData.p35, name: 'P Max 35', line: { color: 'red' } },
    { x: wpData.t, y: wpData.p55, name: 'P Max 55', line: { color: 'darkred', dash: 'dash' } },
    { x: wpData.t, y: wpData.p35Min, name: 'P Min', line: { color: 'gray' } }
  ]} layout={{ title: 'Leistung' }} />
}
