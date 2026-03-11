import { useSimulation } from './hooks/useSimulation'
import Header from './components/Layout/Header'
import BuildingSection from './components/Inputs/BuildingSection'
import PriceSection from './components/Inputs/PriceSection'
import HydraulicSection from './components/Inputs/HydraulicSection'
import SupplementarySection from './components/Inputs/SupplementarySection'
import NightSetback from './components/Inputs/NightSetback'
import HeatPumpSpec from './components/Inputs/HeatPumpSpec'
import DesignTest from './components/Results/DesignTest'
import AnnualResults from './components/Results/AnnualResults'
import Evaluation from './components/Results/Evaluation'
import DesignPlot from './components/Charts/DesignPlot'
import EfficiencyPlot from './components/Charts/EfficiencyPlot'
import DurationPlot from './components/Charts/DurationPlot'
import TemperaturePlot from './components/Charts/TemperaturePlot'
import PowerPlot from './components/Charts/PowerPlot'
import IcingMapPlot from './components/Charts/IcingMapPlot'
import IcingZoomPlot from './components/Charts/IcingZoomPlot'
import CheckPowerPlot from './components/Charts/CheckPowerPlot'
import CheckCopPlot from './components/Charts/CheckCopPlot'
import CheckEtaPlot from './components/Charts/CheckEtaPlot'
import MonthlyPlot from './components/Charts/MonthlyPlot'
import TabContainer from './components/Tabs/TabContainer'
import MonthlyTable from './components/MonthlyTable'
import Disclaimer from './components/Disclaimer'

function App() {
  const {
    inputs, updateInput,
    results, simulate,
    status,
    selectedLocation, loadLocation,
    selectedYear, handleYearChange,
    availableYears, showYearSelector,
    handleCsvUpload
  } = useSimulation()

  return (
    <div className="min-h-screen bg-gray-100" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Full-width top header bar */}
      <Header
        selectedLocation={selectedLocation}
        onLocationChange={loadLocation}
        onCsvUpload={handleCsvUpload}
        onCalculate={simulate}
        statusText={status.text}
        statusSub={status.sub}
        statusColor={status.color}
        selectedYear={selectedYear}
        onYearChange={handleYearChange}
        availableYears={availableYears}
        showYearSelector={showYearSelector}
      />

      {/* Sidebar + Main Content */}
      <div className="flex">
        {/* Left Sidebar — Inputs (scrollable, responsive width) */}
        <aside className="w-[310px] min-w-[260px] max-w-[360px] p-4 overflow-y-auto sticky top-[48px] border-r border-gray-200 bg-white" style={{ height: 'calc(100vh - 48px)' }}>
          <BuildingSection inputs={inputs} onChange={updateInput} />
          <PriceSection inputs={inputs} onChange={updateInput} />
          <HydraulicSection inputs={inputs} onChange={updateInput} />
          <SupplementarySection inputs={inputs} onChange={updateInput} />
          <NightSetback inputs={inputs} onChange={updateInput} />
          <HeatPumpSpec inputs={inputs} onChange={updateInput} />
        </aside>

        {/* Main Content — Results */}
        <main className="flex-1 p-4 min-w-0">
          {results && (
            <>
              <Evaluation agg={results.aggregated} />

              <DesignTest agg={results.aggregated} nat={inputs.nat}>
                <DesignPlot results={results.results} wpData={results.wpData} heizstabMax={inputs.heizstabMax} />
              </DesignTest>

              <AnnualResults agg={results.aggregated} />

              <TabContainer tabs={[
                {
                  id: 'efficiency',
                  label: '1. Effizienz & Dauerlinie',
                  content: (
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg shadow-sm p-4">
                        <h3 className="text-sm font-bold italic text-gray-800 mb-2">
                          Grafik 2: Reale Jahressimulation für {selectedLocation} ({selectedYear})
                        </h3>
                        <EfficiencyPlot results={results.results} wpData={results.wpData} />
                        <p className="text-xs text-gray-500 mt-2">
                          Jeder Punkt ist eine Stunde des gewählten Jahres. Gelbe/Grüne Punkte sind sehr sparsam, dunkle Punkte verbrauchen mehr Strom.
                        </p>
                      </div>
                      <div className="bg-white rounded-lg shadow-sm p-4">
                        <DurationPlot results={results.results} />
                      </div>
                    </div>
                  )
                },
                {
                  id: 'verlauf',
                  label: '2. Verlauf & Taktung',
                  content: (
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg shadow-sm p-4">
                        <TemperaturePlot results={results.results} />
                      </div>
                      <div className="bg-white rounded-lg shadow-sm p-4">
                        <PowerPlot results={results.results} />
                      </div>
                    </div>
                  )
                },
                {
                  id: 'icing',
                  label: '3. Icing Map',
                  content: (
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg shadow-sm p-4">
                        <IcingMapPlot results={results.results} />
                      </div>
                      <div className="bg-white rounded-lg shadow-sm p-4">
                        <IcingZoomPlot results={results.results} />
                      </div>
                    </div>
                  )
                },
                {
                  id: 'monatlich',
                  label: '4. Monatsbilanz',
                  content: (
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg shadow-sm p-4">
                        <MonthlyTable monthly={results.monthly} />
                      </div>
                      <div className="bg-white rounded-lg shadow-sm p-4">
                        <MonthlyPlot monthly={results.monthly} />
                      </div>
                    </div>
                  )
                },
                {
                  id: 'kennlinien',
                  label: '5. Kennlinien Check',
                  content: (
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg shadow-sm p-4">
                        <CheckPowerPlot wpData={results.wpData} />
                      </div>
                      <div className="bg-white rounded-lg shadow-sm p-4">
                        <CheckCopPlot wpData={results.wpData} rawCopData={results.rawCopData} />
                      </div>
                      <div className="bg-white rounded-lg shadow-sm p-4">
                        <CheckEtaPlot wpData={results.wpData} rawCopData={results.rawCopData} />
                      </div>
                    </div>
                  )
                }
              ]} />

              <Disclaimer />
            </>
          )}
        </main>
      </div>
    </div>
  )
}

export default App
