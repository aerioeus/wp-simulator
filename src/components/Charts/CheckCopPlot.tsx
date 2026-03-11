import type { WpData } from '../../simulation/types'
import PlotlyChart from './PlotlyChart'

interface Props { wpData: WpData; rawCopData: number[][] }

export default function CheckCopPlot({ wpData, rawCopData }: Props) {
  const pts35 = rawCopData.filter(p => Math.abs(p[0] - 35) < 10)
  const pts55 = rawCopData.filter(p => Math.abs(p[0] - 55) < 10)

  return <PlotlyChart data={[
    { x: wpData.t, y: wpData.c35, name: 'COP W35', line: { color: 'green' } },
    { x: pts35.map(p => p[1]), y: pts35.map(p => p[2]), mode: 'markers', name: 'W35 Punkte', marker: { color: 'darkgreen', size: 8, symbol: 'diamond' } },
    { x: wpData.t, y: wpData.c55, name: 'COP W55', line: { color: 'blue' } },
    { x: pts55.map(p => p[1]), y: pts55.map(p => p[2]), mode: 'markers', name: 'W55 Punkte', marker: { color: 'darkblue', size: 8, symbol: 'diamond' } }
  ]} layout={{ title: 'Kennlinien Check: COP' }} />
}
