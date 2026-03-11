import { useState } from 'react'

export default function Disclaimer() {
  const [open, setOpen] = useState(true)

  return (
    <div className="bg-white rounded-lg shadow-sm mb-4">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-3 text-left"
      >
        <span className="flex items-center gap-2 text-sm font-bold text-gray-700">
          <span className="text-blue-500">&#x2139;&#xFE0F;</span>
          Wichtige Hinweise zu Genauigkeit &amp; Grenzen der Simulation
        </span>
        <svg
          className={`w-5 h-5 text-gray-400 transition-transform ${open ? '' : 'rotate-180'}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
        </svg>
      </button>

      {open && (
        <div className="px-5 pb-5 text-xs text-gray-600 leading-relaxed">
          <div className="grid grid-cols-2 gap-x-8 gap-y-4">
            {/* 1. Datengrundlage & Wetter */}
            <div>
              <h4 className="font-bold text-gray-800 mb-2">1. Datengrundlage &amp; Wetter</h4>
              <ul className="list-disc ml-4 space-y-1">
                <li><strong>Historische Daten:</strong> Die Simulation nutzt Wetterdaten der Vergangenheit (z.B. 2023). Künftige Winter können kälter oder milder sein.</li>
                <li><strong>Standortgenauigkeit:</strong> Die Wetterdaten basieren auf ERA5-Reanalysedaten (ca. 9-30km Raster). Lokale Mikroklimata (z.B. Kälteseen, windige Höhenlagen) werden nicht exakt abgebildet.</li>
                <li><strong>Zeitauflösung:</strong> Es wird mit Stundenmitteln gerechnet. Echte Lastspitzen innerhalb einer Stunde werden geglättet.</li>
              </ul>
            </div>

            {/* 2. Gebäudemodell */}
            <div>
              <h4 className="font-bold text-gray-800 mb-2">2. Gebäudemodell</h4>
              <ul className="list-disc ml-4 space-y-1">
                <li><strong>Stationäre Betrachtung:</strong> Die Heizlast wird linear zur Außentemperatur berechnet. Solare Gewinne (Fenster) und innere Gewinne (Menschen, Geräte) sind pauschal im &quot;Jahresverbrauch&quot; bzw. der &quot;Heizgrenze&quot; inkludiert, aber nicht dynamisch simuliert.</li>
                <li><strong>Trägheit:</strong> Die thermische Masse des Hauses wird nur durch eine vereinfachte Dämpfung der Außentemperatur (24h Mittel) simuliert. Reales Aufheizverhalten nach Nachtabsenkung kann abweichen.</li>
              </ul>
            </div>

            {/* 3. Technik & Taktung */}
            <div>
              <h4 className="font-bold text-gray-800 mb-2">3. Technik &amp; Taktung</h4>
              <ul className="list-disc ml-4 space-y-1">
                <li><strong>Takt-Algorithmus:</strong> Die &quot;Starts&quot; sind eine rein rechnerische Größe (Stunden, in denen Last &lt; Min-Leistung). Die reale Regelung der WP (Hysterese, Energieintegral, Pausenzeiten) ist komplexer. Die Zahl ist ein Indikator, kein exakter Zähler.</li>
                <li><strong>Abtauung:</strong> Das &quot;Icing-Risiko&quot; ist eine meteorologische Schätzung. Wie gut die WP abtaut (Reverse-Cycle, Heißgas etc.) und wie viel Energie sie dafür wirklich zieht, hängt stark vom Hersteller ab.</li>
                <li><strong>Hydraulik:</strong> Pumpenstrom (Umwälzpumpe) und Leitungsverluste sind in dieser Berechnung <u>nicht</u> enthalten (außer sie sind im COP-Datenblatt bereits eingepreist).</li>
              </ul>
            </div>

            {/* 4. Warmwasser */}
            <div>
              <h4 className="font-bold text-gray-800 mb-2">4. Warmwasser</h4>
              <p className="mb-1">Der Warmwasserbedarf wird als &quot;flache Linie&quot; über das Jahr verteilt (Stundenanteil).</p>
              <ul className="list-disc ml-4 space-y-1">
                <li>Reale Zapfprofile (Duschen am Morgen vs. Abend) werden nicht simuliert.</li>
                <li>Speicherverluste sind nicht explizit berechnet, sondern Teil des Pauschalverbrauchs.</li>
              </ul>
            </div>
          </div>

          {/* 5. Wärmepumpen Daten — full width */}
          <div className="mt-4">
            <h4 className="font-bold text-gray-800 mb-2">5. Wärmepumpen Daten</h4>
            <ul className="list-disc ml-4 space-y-1">
              <li>Die Daten sind alle aus den Herstellerdatenblättern.</li>
              <li>Teilweise fehlen Daten / Angaben sind physikalisch unsinnig -&gt; Wir schätzen! (konservativ)</li>
              <li>Bei Schätzungen / Interpolationen gilt: Wenn ein Hersteller Daten nicht angibt, schätzen wir eher pessimistisch.</li>
            </ul>
          </div>

          <p className="mt-4 pt-3 border-t border-gray-200 text-center text-gray-400 text-[11px] italic">
            Haftungsausschluss / Disclaimer
          </p>
        </div>
      )}
    </div>
  )
}
