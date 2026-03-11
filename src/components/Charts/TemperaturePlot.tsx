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

export default function TemperaturePlot({ results }: Props) {
  const dAx = Array.from({ length: 8760 }, (_, i) => new Date(2023, 0, 1, i).toISOString())
  return <PlotlyChart data={[
    { x: dAx, y: roll(results.t), name: 'Temp (24h)', line: { color: 'blue' } }
  ]} layout={{ title: 'Temperatur' }} />
}
