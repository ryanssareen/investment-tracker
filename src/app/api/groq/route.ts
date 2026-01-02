import { NextRequest, NextResponse } from 'next/server'
import { fetchCompanyDataFromGroq, generateMockData } from '@/lib/groq'

export async function POST(request: NextRequest) {
  try {
    const { ticker, companyName } = await request.json()

    if (!ticker || !companyName) {
      return NextResponse.json(
        { error: 'Ticker and company name are required' },
        { status: 400 }
      )
    }

    // Check if we're in development/testing mode
    const useMock = process.env.NODE_ENV === 'development' && !process.env.GROQ_API_KEY

    let data
    if (useMock) {
      // Use mock data in development without API key
      data = generateMockData(ticker)
    } else {
      // Fetch real data from Groq
      data = await fetchCompanyDataFromGroq(ticker, companyName)
    }

    return NextResponse.json(data)
  } catch (error: any) {
    console.error('Groq route error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to fetch company data' },
      { status: 500 }
    )
  }
}
