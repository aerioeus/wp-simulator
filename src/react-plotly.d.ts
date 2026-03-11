declare module 'react-plotly.js' {
  import type { Component } from 'react'
  interface PlotParams {
    data: any[]
    layout?: any
    config?: any
    style?: React.CSSProperties
    useResizeHandler?: boolean
    onInitialized?: (figure: any, graphDiv: HTMLElement) => void
    onUpdate?: (figure: any, graphDiv: HTMLElement) => void
  }
  export default class Plot extends Component<PlotParams> {}
}
