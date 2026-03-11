import type { AggregatedResults } from '../../simulation/types'

interface Props {
  agg: AggregatedResults
}

function getStyles(color: string) {
  const map: Record<string, { bg: string; border: string; text: string }> = {
    red: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-600' },
    orange: { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-600' },
    yellow: { bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-600' },
    green: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-600' },
    blue: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-600' },
  }
  return map[color] || map.blue
}

export default function Evaluation({ agg }: Props) {
  // JAZ evaluation
  let jazText = '', jazColor = ''
  if (agg.jaz < 3.0) { jazText = 'Nicht gut. Zu hoher Stromverbrauch (Vorlauftemperatur prüfen!).'; jazColor = 'red' }
  else if (agg.jaz < 3.5) { jazText = 'In Ordnung, aber es gibt noch Optimierungspotenzial.'; jazColor = 'yellow' }
  else if (agg.jaz <= 4.0) { jazText = 'Gut. Die Anlage arbeitet effizient und sparsam.'; jazColor = 'green' }
  else { jazText = 'Hervorragend! Sehr hohe Effizienz.'; jazColor = 'blue' }

  // Cycling evaluation
  let taktText = '', taktColor = ''
  if (agg.cyclingPct < 30) { taktText = 'Alles Ok. Die WP moduliert gut und taktet selten.'; taktColor = 'green' }
  else if (agg.cyclingPct <= 50) { taktText = 'Erhöht. Läuft oft unter Min-Leistung & wird häufig takten (Problem für Lebensdauer).'; taktColor = 'orange' }
  else { taktText = 'Überdimensioniert! Minimalleistung passt nicht gut zur Heizlast.'; taktColor = 'red' }

  // Sizing evaluation
  let stabText = '', stabColor = ''
  const natCoverage = agg.loadAtNat > 0 ? (agg.pMaxNat / agg.loadAtNat) * 100 : 100
  if (agg.bivalenzT !== null && agg.bivalenzT > -2.0) {
    stabText = `Unterdimensioniert! Bivalenzpunkt (${agg.bivalenzT.toFixed(1)}°C) ist zu hoch. Deckt an NAT nur ${natCoverage.toFixed(0)}% der Last.`
    stabColor = 'red'
  } else if (agg.stabPct > 5.0) {
    stabText = `Achtung: Heizstab frisst extrem viel Strom (${agg.stabPct.toFixed(1)}% Anteil an der Gesamtenergie p.a.).`
    stabColor = 'red'
  } else if (agg.bivalenzT !== null && agg.bivalenzT > -5.0) {
    stabText = `Knapp bemessen. Heizstab greift ab ${agg.bivalenzT.toFixed(1)}°C ein. Jahresanteil: ${agg.stabPct.toFixed(1)}%.`
    stabColor = 'orange'
  } else {
    const bivText = agg.bivalenzT !== null ? agg.bivalenzT.toFixed(1) + '°C' : 'Keiner'
    stabText = `Sehr gute Auslegung! Bivalenzpunkt bei ${bivText}. Heizstab-Anteil minimal (${agg.stabPct.toFixed(1)}%).`
    stabColor = 'green'
  }

  const cJaz = getStyles(jazColor)
  const cTakt = getStyles(taktColor)
  const cStab = getStyles(stabColor)

  return (
    <div className="bg-white rounded-lg shadow-sm p-5 mb-4">
      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Gesamtfazit der Auslegung</div>
      <h2 className="text-xl font-black text-gray-800 mb-3">Analyse abgeschlossen</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
        <div className={`${cJaz.bg} p-3 rounded border ${cJaz.border}`}>
          <p className={`font-bold ${cJaz.text} uppercase text-[10px] mb-1`}>Effizienz (JAZ)</p>
          <div className="text-2xl font-black text-gray-800 mb-1">{agg.jaz.toFixed(2)}</div>
          <p className="text-[11px] text-gray-700 leading-snug">{jazText}</p>
        </div>
        <div className={`${cTakt.bg} p-3 rounded border ${cTakt.border}`}>
          <p className={`font-bold ${cTakt.text} uppercase text-[10px] mb-1`}>Takt-Check (unterhalb Min. Leistung)</p>
          <div className="text-2xl font-black text-gray-800 mb-1">{agg.cyclingPct.toFixed(1)} %</div>
          <p className="text-[11px] text-gray-700 leading-snug">{taktText}</p>
        </div>
        <div className={`${cStab.bg} p-3 rounded border ${cStab.border}`}>
          <p className={`font-bold ${cStab.text} uppercase text-[10px] mb-1`}>Auslegung & Heizstab</p>
          <div className="text-2xl font-black text-gray-800 mb-1">{agg.stabPct.toFixed(1)} % <span className="text-sm font-normal text-gray-500">p.a.</span></div>
          <p className="text-[11px] text-gray-700 leading-snug">{stabText}</p>
        </div>
      </div>
    </div>
  )
}
