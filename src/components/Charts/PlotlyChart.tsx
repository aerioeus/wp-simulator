import Plot from 'react-plotly.js'

interface Props {
  data: any[]
  layout?: any
}

export default function PlotlyChart({ data, layout }: Props) {
  return (
    <Plot
      data={data}
      layout={{
        margin: { t: 30, b: 40, l: 50, r: 20 },
        legend: { orientation: 'h' as const, y: -0.2 },
        ...layout,
      }}
      useResizeHandler
      style={{ width: '100%', height: '400px' }}
      config={{ responsive: true }}
    />
  )
}
