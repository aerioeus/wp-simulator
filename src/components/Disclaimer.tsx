export default function Disclaimer() {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 mb-4 text-xs text-gray-500 leading-relaxed">
      <h3 className="text-sm font-bold text-gray-700 mb-2">Wichtige Hinweise zu Genauigkeit & Grenzen der Simulation</h3>
      <ol className="list-decimal ml-4 space-y-1">
        <li><strong>Datengrundlage & Wetter:</strong> Historische Daten (z.B. 2023). Standortgenauigkeit: ERA5-Reanalysedaten (ca. 9-30km Raster). Reale Mikroklima-Effekte nicht abgebildet.</li>
        <li><strong>Gebäudemodell:</strong> Lineare Heizlastkennlinie ohne dynamische Solargewinne, interne Lasten oder Speichermasse.</li>
        <li><strong>Thermische Trägheit:</strong> Vereinfachte 24h-Dämpfung. Keine exakte Gebäudesimulation.</li>
        <li><strong>Taktung:</strong> Indikator-basiert, keine exakte Hersteller-Logik. Dient zur Einschätzung der Überdimensionierung.</li>
        <li><strong>Abtauenergie:</strong> Meteorologische Schätzung anhand Taupunkt und Feuchte. Kein exaktes Abtaumodell.</li>
        <li><strong>Pumpen/Verluste:</strong> Nicht berücksichtigt, sofern nicht in Hersteller-COP enthalten.</li>
        <li><strong>Warmwasser:</strong> Gleichverteilung über das Jahr, kein Bedarfsprofil.</li>
      </ol>
      <p className="mt-3 font-medium text-gray-600">
        Dieses Tool dient zur groben Abschätzung und Dimensionierung. Es ersetzt keine professionelle Heizlastberechnung nach DIN EN 12831 und keine Fachplanung. Alle Ergebnisse ohne Gewähr.
      </p>
    </div>
  )
}
