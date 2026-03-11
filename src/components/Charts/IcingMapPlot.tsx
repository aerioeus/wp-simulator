import type { SimulationResults } from '../../simulation/types'
import PlotlyChart from './PlotlyChart'

interface Props { results: SimulationResults }

export default function IcingMapPlot({ results }: Props) {
  return <PlotlyChart data={[{
    x: results.t, y: results.rh, mode: 'markers',
    marker: { size: 4, color: results.icing.map(v => v ? 'red' : 'rgba(0,0,200,0.1)') },
    type: 'scattergl'
  }]} layout={{ title: 'Icing Map', xaxis: { title: 'Außentemperatur (°C)' }, yaxis: { title: 'Relative Feuchte (%)' } }} />
}
