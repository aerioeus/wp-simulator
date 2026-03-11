import type { SimulationResults } from '../../simulation/types'
import PlotlyChart from './PlotlyChart'

interface Props { results: SimulationResults }

function roll(arr: number[]): number[] {
  return arr.map((_, i, a) => {
    let s = 0, c = 0
    for (let j = Math.max(0, i - 23); j <= i; j++) { s += a[j]; c++ }
    return s / c
  })
}

export default function PowerPlot({ results }: Props) {
  const dAx = Array.from({ length: 8760 }, (_, i) => new Date(2023, 0, 1, i).toISOString())
  return <PlotlyChart data={[
    { x: dAx, y: roll(results.load), name: 'Last (24h)', line: { color: 'black' } },
    { x: dAx, y: roll(results.pMin), name: 'Min', line: { color: 'gray', dash: 'dot' } },
    { x: dAx, y: results.load.map((v, i) => results.cycling[i] ? v : null), name: 'Taktung', mode: 'markers', type: 'scattergl', marker: { color: 'rgba(220,38,38,0.5)', size: 3 } }
  ]} layout={{ title: 'Verlauf & Taktung' }} />
}
