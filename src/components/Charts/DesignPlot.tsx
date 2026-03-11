import type { SimulationResults, WpData } from '../../simulation/types'
import PlotlyChart from './PlotlyChart'

interface Props {
  results: SimulationResults
  wpData: WpData
  heizstabMax: number
}

export default function DesignPlot({ results, wpData, heizstabMax }: Props) {
  const data: any[] = [
    {
      x: [results.plotNat, results.plotHeizgrenze],
      y: [results.plotLoadNat, results.plotLoadHg],
      mode: 'lines', name: 'Bedarf Haus',
      line: { color: 'purple', width: 4 }
    },
    {
      x: wpData.t, y: wpData.pMaxCustom,
      mode: 'lines', name: 'Leistung WP (Max)',
      line: { color: 'red', width: 3 }
    },
    {
      x: wpData.t, y: wpData.pMaxCustom.map(p => p + heizstabMax),
      mode: 'lines', name: 'WP + Heizstab',
      line: { color: 'orange', dash: 'dot', width: 2 }
    }
  ]

  if (results.bivT !== null) {
    data.push({
      x: [results.bivT], y: [results.bivP],
      mode: 'markers+text', name: 'Grenze',
      text: [`Heizstab-Start ab ${results.bivT.toFixed(1)}°C`],
      textposition: 'top right',
      textfont: { color: 'darkred' },
      marker: { color: 'darkred', size: 12, symbol: 'x' }
    })
  }

  return <PlotlyChart data={data} layout={{
    xaxis: { title: 'Außentemperatur (°C)', gridcolor: '#eee' },
    yaxis: { title: 'Leistung (kW)', gridcolor: '#eee' }
  }} />
}
