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
    <div className="min-h-screen bg-gray-100 p-4" style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="max-w-7xl mx-auto">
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

        {/* Input sections in 3-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          <div>
            <BuildingSection inputs={inputs} onChange={updateInput} />
            <PriceSection inputs={inputs} onChange={updateInput} />
          </div>
          <div>
            <HydraulicSection inputs={inputs} onChange={updateInput} />
            <SupplementarySection inputs={inputs} onChange={updateInput} />
            <NightSetback inputs={inputs} onChange={updateInput} />
          </div>
          <div>
            <HeatPumpSpec inputs={inputs} onChange={updateInput} />
          </div>
        </div>

        {/* Results */}
        {results && (
          <>
            <DesignTest agg={results.aggregated} nat={inputs.nat} />
            <DesignPlot results={results.results} wpData={results.wpData} heizstabMax={inputs.heizstabMax} />

            <AnnualResults agg={results.aggregated} />
            <EfficiencyPlot results={results.results} wpData={results.wpData} />

            <Evaluation agg={results.aggregated} />

            <TabContainer tabs={[
              {
                id: 'efficiency',
                label: '1. Effizienz & Dauerlinie',
                content: <DurationPlot results={results.results} />
              },
              {
                id: 'verlauf',
                label: '2. Verlauf & Taktung',
                content: (
                  <>
                    <TemperaturePlot results={results.results} />
                    <PowerPlot results={results.results} />
                  </>
                )
              },
              {
                id: 'icing',
                label: '3. Icing Map',
                content: (
                  <>
                    <IcingMapPlot results={results.results} />
                    <IcingZoomPlot results={results.results} />
                  </>
                )
              },
              {
                id: 'monatlich',
                label: '4. Monatsbilanz',
                content: (
                  <>
                    <MonthlyTable monthly={results.monthly} />
                    <MonthlyPlot monthly={results.monthly} />
                  </>
                )
              },
              {
                id: 'kennlinien',
                label: '5. Kennlinien Check',
                content: (
                  <>
                    <CheckPowerPlot wpData={results.wpData} />
                    <CheckCopPlot wpData={results.wpData} rawCopData={results.rawCopData} />
                    <CheckEtaPlot wpData={results.wpData} rawCopData={results.rawCopData} />
                  </>
                )
              }
            ]} />

            <Disclaimer />
          </>
        )}
      </div>
    </div>
  )
}

export default App
