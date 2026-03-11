import Papa from 'papaparse'
import type { WeatherDataPoint, ClimateProfile } from './types'

export function generateCityWeather(profile: ClimateProfile): WeatherDataPoint[] {
  const data: WeatherDataPoint[] = []
  for (let i = 0; i < 8760; i++) {
    const hour = i % 24
    const annualRad = ((i + 300) / 8760) * 2 * Math.PI
    const annualTemp = profile.avg - profile.amp * Math.cos(annualRad)
    const dailyRad = ((hour - 15) / 24) * 2 * Math.PI
    const dailyTemp = (3.5 + 2.5 * Math.sin(annualRad)) * Math.cos(dailyRad)
    const t = annualTemp + dailyTemp + (Math.random() - 0.5) * 4.0
    const rh = 85 - 15 * Math.sin(annualRad) - 15 * Math.cos(dailyRad) + (Math.random() - 0.5) * 10
    data.push({
      t,
      rh: Math.min(100, Math.max(20, rh)),
      idx: i,
      year: 2023
    })
  }
  return data
}

export interface ParseResult {
  allData: WeatherDataPoint[]
  years: number[]
  isSeries: boolean
}

export function parseWeatherCSV(csvRaw: string): ParseResult | null {
  const lines = csvRaw.split(/\r?\n/)
  let headerIdx = -1
  for (let i = 0; i < Math.min(lines.length, 100); i++) {
    const l = lines[i].toLowerCase()
    if ((l.includes('time') || l.includes('date')) && (l.includes('t2m') || l.includes('temp') || l.includes('temperature'))) {
      headerIdx = i
      break
    }
  }
  if (headerIdx === -1) return null

  const results = Papa.parse(lines.slice(headerIdx).join('\n'), {
    header: true,
    dynamicTyping: true,
    skipEmptyLines: true
  })

  const fields = results.meta.fields || []
  const tempCol = fields.find(f => f.toLowerCase().includes('t2m') || f.toLowerCase().includes('temp'))
  const rhCol = fields.find(f => f.toLowerCase().includes('rh') || f.toLowerCase().includes('hum'))
  const timeCol = fields.find(f => f.toLowerCase().includes('time') || f.toLowerCase().includes('date'))

  if (!tempCol) return null

  const cleanData: WeatherDataPoint[] = []
  const yearsFound = new Set<number>()
  let idx = 0

  ;(results.data as Record<string, unknown>[]).forEach(row => {
    const t = parseFloat(String(row[tempCol]))
    const rh = rhCol ? parseFloat(String(row[rhCol])) : 80
    let year = 2023
    if (timeCol && row[timeCol]) {
      const timeStr = String(row[timeCol])
      if (timeStr.length >= 4 && !isNaN(parseInt(timeStr.substring(0, 4))))
        year = parseInt(timeStr.substring(0, 4))
    }
    if (!isNaN(t)) {
      cleanData.push({ t, rh: isNaN(rh) ? 80 : rh, idx: idx++, year })
      yearsFound.add(year)
    }
  })

  if (cleanData.length < 100) return null

  const sortedYears = Array.from(yearsFound).sort()
  const isSeries = yearsFound.size > 1 || cleanData.length > 9000

  return { allData: cleanData, years: sortedYears, isSeries }
}

export function filterByYear(allData: WeatherDataPoint[], selectedYear: string): WeatherDataPoint[] {
  let weatherData: WeatherDataPoint[]

  if (selectedYear === 'all') {
    const acc = new Array(8760).fill(null).map(() => ({ t: 0, rh: 0, count: 0 }))
    let currentYear: number | string = -1
    let hourIndex = 0

    allData.forEach(d => {
      if (d.year !== currentYear) {
        currentYear = d.year
        hourIndex = 0
      }
      if (hourIndex < 8760) {
        acc[hourIndex].t += d.t
        acc[hourIndex].rh += d.rh
        acc[hourIndex].count++
      }
      hourIndex++
    })

    weatherData = acc.map((e, i) => ({
      t: e.count > 0 ? e.t / e.count : 0,
      rh: e.count > 0 ? e.rh / e.count : 80,
      idx: i,
      year: 'AVG' as string
    }))
  } else {
    const y = parseInt(selectedYear)
    weatherData = allData.filter(d => d.year === y)
  }

  return padTo8760(weatherData)
}

export function padTo8760(data: WeatherDataPoint[]): WeatherDataPoint[] {
  if (data.length === 0) return data
  const result = [...data]
  const originalLength = result.length
  while (result.length < 8760) {
    const copy = { ...result[result.length % originalLength] }
    copy.idx = result.length
    result.push(copy)
  }
  return result.slice(0, 8760)
}
