import type { SimulationResults, WpData } from '../../simulation/types'
import PlotlyChart from './PlotlyChart'

interface Props {
  results: SimulationResults
  wpData: WpData
}

export default function EfficiencyPlot({ results, wpData }: Props) {
  const sX: number[] = [], sY: number[] = [], sC: number[] = []
  for (let i = 0; i < 8760; i += 4) {
    if (results.load[i] > 0.1) {
      sX.push(results.t[i])
      sY.push(results.load[i])
      sC.push(results.cop[i])
    }
  }

  return <PlotlyChart data={[
    { x: wpData.t, y: wpData.pMaxCustom, mode: 'lines', name: 'Limit WP', line: { color: 'rgba(255,0,0,0.2)', width: 1 } },
    { x: wpData.t, y: wpData.p35Min, mode: 'lines', name: 'Min. Grenze', line: { color: 'rgba(0,0,0,0.2)', dash: 'dash' } },
    { x: sX, y: sY, mode: 'markers', marker: { size: 4, color: sC, colorscale: 'Viridis', showscale: true, colorbar: { title: 'COP', thickness: 10 } }, name: 'Stunden im Jahr' }
  ]} layout={{
    xaxis: { title: 'Außentemperatur (°C)', gridcolor: '#eee' },
    yaxis: { title: 'Leistung (kW)', gridcolor: '#eee' }
  }} />
}
