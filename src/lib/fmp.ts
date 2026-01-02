// Financial Modeling Prep API client
// Provides accurate financial data for stocks

const FMP_BASE_URL = 'https://financialmodelingprep.com/api/v3'

function getApiKey(): string {
  const apiKey = process.env.FMP_API_KEY
  if (!apiKey) {
    throw new Error('FMP_API_KEY is not configured')
  }
  return apiKey
}

// Key metrics: P/B, P/E, ROCE (TTM values)
export async function getKeyMetrics(ticker: string) {
  const res = await fetch(
    `${FMP_BASE_URL}/ratios-ttm/${ticker}?apikey=${getApiKey()}`
  )
  if (!res.ok) {
    throw new Error(`Failed to fetch key metrics: ${res.status}`)
  }
  const data = await res.json()
  return data[0] || null
}

// Growth metrics for calculating CAGR and sales growth variance
export async function getGrowthMetrics(ticker: string) {
  const res = await fetch(
    `${FMP_BASE_URL}/financial-growth/${ticker}?period=annual&limit=5&apikey=${getApiKey()}`
  )
  if (!res.ok) {
    throw new Error(`Failed to fetch growth metrics: ${res.status}`)
  }
  return res.json()
}

// Historical stock prices (5 years of daily data)
export async function getHistoricalPrices(ticker: string) {
  const res = await fetch(
    `${FMP_BASE_URL}/historical-price-full/${ticker}?timeseries=1825&apikey=${getApiKey()}`
  )
  if (!res.ok) {
    throw new Error(`Failed to fetch historical prices: ${res.status}`)
  }
  const data = await res.json()
  return data.historical || []
}

// Historical ratios for P/E chart (quarterly data)
export async function getHistoricalRatios(ticker: string) {
  const res = await fetch(
    `${FMP_BASE_URL}/ratios/${ticker}?period=quarter&limit=40&apikey=${getApiKey()}`
  )
  if (!res.ok) {
    throw new Error(`Failed to fetch historical ratios: ${res.status}`)
  }
  return res.json()
}

// Calculate sales growth variance from growth metrics
function calculateGrowthVariance(growthData: any[], years: number): number | null {
  if (!growthData || growthData.length < years) return null

  const relevantData = growthData.slice(0, years)
  const growthRates = relevantData
    .map((d: any) => d.revenueGrowth)
    .filter((g: any) => g !== null && g !== undefined)

  if (growthRates.length === 0) return null

  // Calculate average growth rate as percentage
  const avgGrowth = growthRates.reduce((a: number, b: number) => a + b, 0) / growthRates.length
  return avgGrowth * 100
}

// Calculate CAGR from growth metrics
function calculateCAGR(growthData: any[]): number | null {
  if (!growthData || growthData.length < 2) return null

  const years = Math.min(growthData.length, 5)
  const growthRates = growthData
    .slice(0, years)
    .map((d: any) => d.revenueGrowth)
    .filter((g: any) => g !== null && g !== undefined)

  if (growthRates.length === 0) return null

  // Compound the growth rates
  let compoundFactor = 1
  for (const rate of growthRates) {
    compoundFactor *= (1 + rate)
  }

  // Calculate CAGR
  const cagr = (Math.pow(compoundFactor, 1 / growthRates.length) - 1) * 100
  return cagr
}

// Main function to fetch all company data
export async function fetchCompanyData(ticker: string) {
  try {
    // Fetch all data in parallel
    const [keyMetrics, growthMetrics, historicalPrices, historicalRatios] = await Promise.all([
      getKeyMetrics(ticker),
      getGrowthMetrics(ticker),
      getHistoricalPrices(ticker),
      getHistoricalRatios(ticker),
    ])

    // Extract metrics
    const metrics = {
      pb: keyMetrics?.priceToBookRatioTTM ?? null,
      pe: keyMetrics?.priceEarningsRatioTTM ?? null,
      roce: keyMetrics?.returnOnCapitalEmployedTTM ? keyMetrics.returnOnCapitalEmployedTTM * 100 : null,
      cagr: calculateCAGR(growthMetrics),
      salesGrowthVariance5yr: calculateGrowthVariance(growthMetrics, 5),
      salesGrowthVariance3yr: calculateGrowthVariance(growthMetrics, 3),
    }

    // Format price history (sample to reduce data points for chart)
    const priceHistory = historicalPrices
      .filter((_: any, i: number) => i % 5 === 0) // Every 5th day to reduce points
      .map((item: any) => ({
        date: item.date,
        price: item.close,
      }))
      .reverse() // Oldest first

    // Format P/E history from quarterly ratios
    const peHistory = historicalRatios
      .filter((item: any) => item.priceEarningsRatio !== null)
      .map((item: any) => ({
        date: item.date,
        pe: item.priceEarningsRatio,
      }))
      .reverse() // Oldest first

    return {
      metrics,
      priceHistory,
      peHistory,
    }
  } catch (error: any) {
    console.error('FMP API error:', error)
    throw new Error(`Failed to fetch data for ${ticker}: ${error.message}`)
  }
}
