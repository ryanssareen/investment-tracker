import Groq from 'groq-sdk'
import type { CompanyMetrics, PricePoint, PEPoint } from '@/types'

// Initialize Groq client (server-side only)
function getGroqClient() {
  const apiKey = process.env.GROQ_API_KEY
  if (!apiKey) {
    throw new Error('GROQ_API_KEY is not configured')
  }
  return new Groq({ apiKey })
}

// Prompt template for extracting financial metrics
const METRICS_PROMPT = `You are a financial data assistant. Search the web for the most recent financial data for the company with ticker symbol {TICKER}.

Return the data in the following JSON format ONLY (no other text):
{
  "metrics": {
    "pb": <number or null>,
    "pe": <number or null>,
    "cagr": <number or null>,
    "salesGrowthVariance5yr": <number or null>,
    "salesGrowthVariance3yr": <number or null>,
    "roce": <number or null>
  },
  "priceHistory": [
    {"date": "YYYY-MM-DD", "price": <number>}
  ],
  "peHistory": [
    {"date": "YYYY-MM-DD", "pe": <number>}
  ]
}

Where:
- pb: Price-to-Book ratio (current)
- pe: Price-to-Earnings ratio (TTM)
- cagr: 5-year Compound Annual Growth Rate as percentage
- salesGrowthVariance5yr: 5-year sales/revenue growth variance as percentage
- salesGrowthVariance3yr: 3-year sales/revenue growth variance as percentage
- roce: Return on Capital Employed as percentage
- priceHistory: Last 12 months of monthly closing prices (most recent 12 data points)
- peHistory: Last 12 months of monthly P/E ratios

Use null for any metric you cannot find reliable data for. For history arrays, include as many data points as available (up to 12 months).

The ticker symbol is: {TICKER}
The company name is: {COMPANY_NAME}

Search for the most recent financial data and return ONLY the JSON object.`

export interface FetchCompanyDataResult {
  metrics: CompanyMetrics
  priceHistory: PricePoint[]
  peHistory: PEPoint[]
}

export async function fetchCompanyDataFromGroq(
  ticker: string,
  companyName: string
): Promise<FetchCompanyDataResult> {
  const groq = getGroqClient()

  const prompt = METRICS_PROMPT
    .replace('{TICKER}', ticker)
    .replace('{COMPANY_NAME}', companyName)

  try {
    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: 'You are a financial data extraction assistant. You search for financial data and return it in structured JSON format. Always respond with valid JSON only.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.1,
      max_tokens: 2000,
    })

    const responseText = completion.choices[0]?.message?.content || ''

    // Parse the JSON response
    const jsonMatch = responseText.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      throw new Error('Failed to extract JSON from response')
    }

    const data = JSON.parse(jsonMatch[0])

    // Validate and sanitize the response
    const result: FetchCompanyDataResult = {
      metrics: {
        pb: parseNumber(data.metrics?.pb),
        pe: parseNumber(data.metrics?.pe),
        cagr: parseNumber(data.metrics?.cagr),
        salesGrowthVariance5yr: parseNumber(data.metrics?.salesGrowthVariance5yr),
        salesGrowthVariance3yr: parseNumber(data.metrics?.salesGrowthVariance3yr),
        roce: parseNumber(data.metrics?.roce),
      },
      priceHistory: parseHistoryArray(data.priceHistory, 'price'),
      peHistory: parseHistoryArray(data.peHistory, 'pe'),
    }

    return result
  } catch (error: any) {
    console.error('Groq API error:', error)
    throw new Error(`Failed to fetch data for ${ticker}: ${error.message}`)
  }
}

function parseNumber(value: any): number | null {
  if (value === null || value === undefined) return null
  const num = Number(value)
  return isNaN(num) ? null : num
}

function parseHistoryArray(arr: any[], valueKey: string): any[] {
  if (!Array.isArray(arr)) return []

  return arr
    .filter((item) => item && item.date && item[valueKey] !== undefined)
    .map((item) => ({
      date: String(item.date),
      [valueKey]: Number(item[valueKey]),
    }))
    .filter((item) => !isNaN(Number(item[valueKey])))
    .slice(0, 12) // Limit to 12 data points
}

// Generate mock data for development/testing
export function generateMockData(ticker: string): FetchCompanyDataResult {
  const basePrice = Math.random() * 200 + 50
  const basePE = Math.random() * 30 + 10

  const priceHistory: PricePoint[] = []
  const peHistory: PEPoint[] = []

  for (let i = 11; i >= 0; i--) {
    const date = new Date()
    date.setMonth(date.getMonth() - i)
    const dateStr = date.toISOString().split('T')[0]

    priceHistory.push({
      date: dateStr,
      price: basePrice * (1 + (Math.random() - 0.5) * 0.2),
    })

    peHistory.push({
      date: dateStr,
      pe: basePE * (1 + (Math.random() - 0.5) * 0.3),
    })
  }

  return {
    metrics: {
      pb: Math.random() * 5 + 0.5,
      pe: basePE,
      cagr: (Math.random() - 0.3) * 30,
      salesGrowthVariance5yr: (Math.random() - 0.3) * 40,
      salesGrowthVariance3yr: (Math.random() - 0.3) * 50,
      roce: Math.random() * 30 + 5,
    },
    priceHistory,
    peHistory,
  }
}
