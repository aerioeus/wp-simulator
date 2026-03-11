import { useState, useCallback, useEffect } from 'react'
import type { SimulationInputs, WeatherDataPoint } from '../simulation/types'
import { DEFAULT_INPUTS } from '../simulation/types'
import { runSimulation } from '../simulation/engine'
import type { SimulationOutput } from '../simulation/engine'
import { generateCityWeather, parseWeatherCSV, filterByYear, padTo8760 } from '../simulation/weather'
import { CLIMATE_PROFILES, CITY_CSV_MAP } from '../simulation/presets'

export function useSimulation() {
  const [inputs, setInputs] = useState<SimulationInputs>(DEFAULT_INPUTS)
  const [weatherData, setWeatherData] = useState<WeatherDataPoint[]>([])
  const [allWeatherData, setAllWeatherData] = useState<WeatherDataPoint[]>([])
  const [results, setResults] = useState<SimulationOutput | null>(null)
  const [status, setStatus] = useState({ text: 'Lade...', sub: 'Bitte warten', color: 'text-gray-500' })
  const [selectedYear, setSelectedYear] = useState<string>('')
  const [availableYears, setAvailableYears] = useState<number[]>([])
  const [showYearSelector, setShowYearSelector] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState('frankfurt')

  const updateInput = useCallback(<K extends keyof SimulationInputs>(key: K, value: SimulationInputs[K]) => {
    setInputs(prev => ({ ...prev, [key]: value }))
  }, [])

  const simulate = useCallback(() => {
    if (weatherData.length === 0) return
    try {
      const result = runSimulation(inputs, weatherData)
      setResults(result)
    } catch (e) {
      console.error('Simulation error:', e)
    }
  }, [inputs, weatherData])

  // Auto-run simulation when inputs or weather data change
  useEffect(() => {
    if (weatherData.length > 0) simulate()
  }, [simulate, weatherData])

  const loadLocation = useCallback((cityKey: string) => {
    setSelectedLocation(cityKey)
    const profile = CLIMATE_PROFILES[cityKey] || CLIMATE_PROFILES.frankfurt
    const filename = CITY_CSV_MAP[cityKey] || 'Frankfurt.csv'

    setStatus({ text: `Lade ${profile.name}...`, sub: 'Bitte warten', color: 'text-gray-500' })
    setShowYearSelector(false)

    fetch(`/data/${filename}`)
      .then(response => {
        if (!response.ok) throw new Error('HTTP error')
        return response.text()
      })
      .then(text => {
        const parsed = parseWeatherCSV(text)
        if (parsed) {
          setAllWeatherData(parsed.allData)
          if (parsed.isSeries) {
            setAvailableYears(parsed.years)
            setShowYearSelector(true)
            const latestYear = String(parsed.years[parsed.years.length - 1])
            setSelectedYear(latestYear)
            setWeatherData(filterByYear(parsed.allData, latestYear))
            setStatus({ text: `Preset: ${profile.name}`, sub: `Jahr ${latestYear}`, color: 'text-blue-600' })
          } else {
            const padded = padTo8760(parsed.allData.slice(0, 8760))
            setWeatherData(padded)
            setStatus({ text: `Preset: ${profile.name}`, sub: 'Datensatz geladen', color: 'text-blue-600' })
          }
        } else {
          throw new Error('Parse error')
        }
      })
      .catch(() => {
        // Fallback: generate synthetic weather
        const syntheticData = generateCityWeather(profile)
        setAllWeatherData(syntheticData)
        setWeatherData(syntheticData)
        setShowYearSelector(false)
        setStatus({ text: `${profile.name} (Sim)`, sub: 'CSV fehlt → Synthetik', color: 'text-orange-600' })
      })
  }, [])

  const handleYearChange = useCallback((year: string) => {
    setSelectedYear(year)
    const filtered = filterByYear(allWeatherData, year)
    setWeatherData(filtered)
    if (year === 'all') {
      setStatus(prev => ({ ...prev, sub: `Ø aus ${Math.round(allWeatherData.length / 8760)} Jahren` }))
    } else {
      setStatus(prev => ({ ...prev, sub: `Jahr ${year}` }))
    }
  }, [allWeatherData])

  const handleCsvUpload = useCallback((csvText: string) => {
    const parsed = parseWeatherCSV(csvText)
    if (parsed) {
      setAllWeatherData(parsed.allData)
      if (parsed.isSeries) {
        setAvailableYears(parsed.years)
        setShowYearSelector(true)
        const latestYear = String(parsed.years[parsed.years.length - 1])
        setSelectedYear(latestYear)
        setWeatherData(filterByYear(parsed.allData, latestYear))
      } else {
        setWeatherData(padTo8760(parsed.allData.slice(0, 8760)))
        setShowYearSelector(false)
      }
      setStatus({ text: 'Upload', sub: 'Datensatz geladen', color: 'text-blue-600' })
    } else {
      setStatus({ text: 'Fehler', sub: 'CSV konnte nicht gelesen werden', color: 'text-red-600' })
    }
  }, [])

  // Load initial weather data on mount
  useEffect(() => {
    loadLocation('frankfurt')
  }, [loadLocation])

  return {
    inputs, updateInput, setInputs,
    results, simulate,
    status,
    selectedLocation, loadLocation,
    selectedYear, handleYearChange,
    availableYears, showYearSelector,
    handleCsvUpload
  }
}
