import type { AggregatedResults } from '../../simulation/types'

interface Props {
  agg: AggregatedResults
  nat: number
}

export default function DesignTest({ agg, nat }: Props) {
  const wpColor = agg.pMaxNat >= agg.loadAtNat
    ? 'text-green-600'
    : agg.pMaxNat + 6 >= agg.loadAtNat
      ? 'text-orange-500'
      : 'text-red-600'

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
      <h2 className="text-lg font-bold text-gray-800 mb-3">1. Der Härtetest (Theoretische Auslegung)</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
        <div>
          <span className="text-gray-500">NAT:</span>
          <span className="ml-2 font-bold">{nat} °C</span>
        </div>
        <div>
          <span className="text-gray-500">Heizlast Haus (@NAT):</span>
          <span className="ml-2 font-bold">{agg.loadAtNat.toFixed(1)} kW</span>
        </div>
        <div>
          <span className="text-gray-500">Max. Leistung WP (@NAT):</span>
          <span className={`ml-2 font-bold ${wpColor}`}>{agg.pMaxNat.toFixed(1)} kW</span>
        </div>
        <div>
          <span className="text-gray-500">Bivalenzpunkt:</span>
          <span className="ml-2 font-bold">{agg.bivalenzText}</span>
        </div>
      </div>
    </div>
  )
}
