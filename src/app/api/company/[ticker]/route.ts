import { NextRequest, NextResponse } from 'next/server'
import { getCompanyData, saveCompanyData, isCompanyDataStale } from '@/lib/firestore'
import YahooFinance from 'yahoo-finance2'

// Force Node.js runtime
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// Initialize Yahoo Finance client
const yahooFinance = new YahooFinance()

// Format ticker for Yahoo Finance
function formatTicker(ticker: string): string {
  if (ticker.includes('.')) return ticker.toUpperCase()

  const upperTicker = ticker.toUpperCase()

  // Common US stocks - no suffix needed
  const usStocks = ['AAPL', 'MSFT', 'GOOGL', 'GOOG', 'AMZN', 'META', 'NVDA', 'TSLA', 'JPM', 'V', 'MA', 'HD', 'PG', 'JNJ', 'UNH', 'XOM', 'BAC', 'PFE', 'ABBV', 'KO', 'PEP', 'MRK', 'TMO', 'COST', 'DIS', 'CSCO', 'WMT', 'ABT', 'MCD', 'ACN', 'NKE', 'ADBE', 'NFLX', 'CRM', 'INTC', 'AMD', 'QCOM', 'TXN', 'ORCL', 'IBM']
  
  if (usStocks.includes(upperTicker)) {
    return upperTicker
  }

  // Try as Indian stock (NSE) by default
  return `${upperTicker}.NS`
}

// Fetch key metrics from Yahoo Finance
async function getQuoteAndStats(ticker: string) {
  const formattedTicker = formatTicker(ticker)
  
  try {
    const [quote, quoteSummary] = await Promise.all([
      yahooFinance.quote(formattedTicker),
      yahooFinance.quoteSummary(formattedTicker, {
        modules: ['defaultKeyStatistics', 'financialData', 'incomeStatementHistory']
      })
    ])

    return { quote, quoteSummary, formattedTicker }
  } catch (error) {
    if (ticker.includes('.')) throw error
    
    // Try without suffix (US stock)
    try {
      const [quote, quoteSummary] = await Promise.all([
        yahooFinance.quote(ticker.toUpperCase()),
        yahooFinance.quoteSummary(ticker.toUpperCase(), {
          modules: ['defaultKeyStatistics', 'financialData', 'incomeStatementHistory']
        })
      ])
      return { quote, quoteSummary, formattedTicker: ticker.toUpperCase() }
    } catch {
      // Try BSE
      const bseTicker = `${ticker.toUpperCase()}.BO`
      const [quote, quoteSummary] = await Promise.all([
        yahooFinance.quote(bseTicker),
        yahooFinance.quoteSummary(bseTicker, {
          modules: ['defaultKeyStatistics', 'financialData', 'incomeStatementHistory']
        })
      ])
      return { quote, quoteSummary, formattedTicker: bseTicker }
    }
  }
}

// Fetch historical prices
async function getHistoricalPrices(ticker: string) {
  const fiveYearsAgo = new Date()
  fiveYearsAgo.setFullYear(fiveYearsAgo.getFullYear() - 5)

  const historical = await yahooFinance.chart(ticker, {
    period1: fiveYearsAgo,
    interval: '1wk'
  })

  return historical.quotes || []
}

// Calculate growth metrics
function calculateGrowthMetrics(incomeHistory: any[]) {
  if (!incomeHistory || incomeHistory.length < 2) {
    return { cagr: null, salesGrowth3yr: null, salesGrowth5yr: null }
  }

  const sorted = [...incomeHistory].sort((a, b) => 
    new Date(b.endDate).getTime() - new Date(a.endDate).getTime()
  )

  const revenues = sorted
    .map(item => item.totalRevenue)
    .filter(r => r !== null && r !== undefined)

  if (revenues.length < 2) {
    return { cagr: null, salesGrowth3yr: null, salesGrowth5yr: null }
  }

  const growthRates: number[] = []
  for (let i = 0; i < revenues.length - 1; i++) {
    if (revenues[i + 1] > 0) {
      const growth = (revenues[i] - revenues[i + 1]) / revenues[i + 1]
      growthRates.push(growth)
    }
  }

  const salesGrowth3yr = growthRates.length >= 3
    ? (growthRates.slice(0, 3).reduce((a, b) => a + b, 0) / 3) * 100
    : growthRates.length > 0
      ? (growthRates.reduce((a, b) => a + b, 0) / growthRates.length) * 100
      : null

  const salesGrowth5yr = growthRates.length >= 5
    ? (growthRates.slice(0, 5).reduce((a, b) => a + b, 0) / 5) * 100
    : salesGrowth3yr

  let cagr = null
  if (revenues.length >= 2) {
    const years = Math.min(revenues.length - 1, 5)
    const startRevenue = revenues[years]
    const endRevenue = revenues[0]
    if (startRevenue > 0) {
      cagr = (Math.pow(endRevenue / startRevenue, 1 / years) - 1) * 100
    }
  }

  return { cagr, salesGrowth3yr, salesGrowth5yr }
}

// Main function to fetch all company data
async function fetchCompanyData(ticker: string) {
  const { quote, quoteSummary, formattedTicker } = await getQuoteAndStats(ticker)
  const historicalPrices = await getHistoricalPrices(formattedTicker)

  const keyStats = quoteSummary.defaultKeyStatistics || {}
  const financialData = quoteSummary.financialData || {}
  const incomeHistory = quoteSummary.incomeStatementHistory?.incomeStatementHistory || []

  const growthMetrics = calculateGrowthMetrics(incomeHistory)

  const metrics = {
    pb: keyStats.priceToBook ?? quote.priceToBook ?? null,
    pe: quote.trailingPE ?? keyStats.trailingPE ?? null,
    roce: financialData.returnOnEquity 
      ? financialData.returnOnEquity * 100 
      : null,
    cagr: growthMetrics.cagr,
    salesGrowthVariance5yr: growthMetrics.salesGrowth5yr,
    salesGrowthVariance3yr: growthMetrics.salesGrowth3yr,
  }

  const priceHistory = historicalPrices
    .filter((item: any) => item.close !== null)
    .map((item: any) => ({
      date: new Date(item.date).toISOString().split('T')[0],
      price: item.close,
    }))

  const eps = quote.epsTrailingTwelveMonths
  const peHistory = eps && eps > 0
    ? priceHistory.map((item: any) => ({
        date: item.date,
        pe: item.price / eps,
      }))
    : []

  return { metrics, priceHistory, peHistory }
}

export async function GET(
  request: NextRequest,
  { params }: { params: { ticker: string } }
) {
  try {
    const ticker = params.ticker.toUpperCase()
    const searchParams = request.nextUrl.searchParams
    const companyName = searchParams.get('name') || ticker
    const forceRefresh = searchParams.get('refresh') === 'true'

    // Check cache first
    if (!forceRefresh) {
      try {
        const cachedData = await getCompanyData(ticker)
        if (cachedData && !(await isCompanyDataStale(ticker))) {
          return NextResponse.json({
            ...cachedData,
            cached: true,
          })
        }
      } catch (cacheError) {
        console.warn('Cache check failed:', cacheError)
      }
    }

    // Fetch fresh data
    const data = await fetchCompanyData(ticker)

    // Save to cache
    try {
      await saveCompanyData({
        ticker,
        name: companyName,
        ...data,
      })
    } catch (cacheError) {
      console.warn('Failed to cache:', cacheError)
    }

    return NextResponse.json({
      ticker,
      name: companyName,
      ...data,
      cached: false,
    })
  } catch (error: any) {
    console.error('Company data error:', error)
    
    let errorMessage = error.message || 'Failed to fetch company data'
    if (errorMessage.includes('Not Found') || errorMessage.includes('404')) {
      errorMessage = `Ticker "${params.ticker}" not found. For Indian stocks, try adding .NS or .BO suffix.`
    }
    
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    )
  }
}
