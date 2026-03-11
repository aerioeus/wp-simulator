import type { SimulationResults } from '../../simulation/types'
import PlotlyChart from './PlotlyChart'

interface Props { results: SimulationResults }

export default function DurationPlot({ results }: Props) {
  const sd = results.load.map((l, i) => ({ l, wp: results.th[i], st: results.stab[i], df: results.deficit[i] }))
    .sort((a, b) => b.l - a.l)
  const x = Array.from({ length: 8760 }, (_, i) => i)

  return <PlotlyChart data={[
    { x, y: sd.map(d => d.wp), stackgroup: '1', name: 'WP', fillcolor: 'rgba(34,197,94,0.6)', line: { width: 0 } },
    { x, y: sd.map(d => d.st), stackgroup: '1', name: 'Stab', fillcolor: 'rgba(239,68,68,0.8)', line: { width: 0 } },
    { x, y: sd.map(d => d.df), stackgroup: '1', name: 'Defizit', fillcolor: 'rgba(0,0,0,0.7)', line: { width: 0 } }
  ]} layout={{ title: 'Dauerlinie' }} />
}
