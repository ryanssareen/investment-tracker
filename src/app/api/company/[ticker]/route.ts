import { NextRequest, NextResponse } from 'next/server'
import { getCompanyData, saveCompanyData, isCompanyDataStale } from '@/lib/firestore'
import { fetchCompanyData } from '@/lib/fmp'

export async function GET(
  request: NextRequest,
  { params }: { params: { ticker: string } }
) {
  try {
    const ticker = params.ticker.toUpperCase()
    const searchParams = request.nextUrl.searchParams
    const companyName = searchParams.get('name') || ticker
    const forceRefresh = searchParams.get('refresh') === 'true'

    // Check cache first (unless force refresh)
    if (!forceRefresh) {
      const cachedData = await getCompanyData(ticker)
      if (cachedData && !(await isCompanyDataStale(ticker))) {
        return NextResponse.json({
          ...cachedData,
          cached: true,
        })
      }
    }

    // Fetch fresh data from Financial Modeling Prep API
    const data = await fetchCompanyData(ticker)

    // Save to cache
    try {
      await saveCompanyData({
        ticker,
        name: companyName,
        ...data,
      })
    } catch (cacheError) {
      console.warn('Failed to cache company data:', cacheError)
    }

    return NextResponse.json({
      ticker,
      name: companyName,
      ...data,
      cached: false,
    })
  } catch (error: any) {
    console.error('Company data route error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to fetch company data' },
      { status: 500 }
    )
  }
}
