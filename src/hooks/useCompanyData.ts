'use client'

import { useState, useEffect, useCallback } from 'react'
import type { CompanyData } from '@/types'

interface UseCompanyDataResult {
  data: CompanyData | null
  loading: boolean
  error: string | null
  refresh: () => Promise<void>
  isCached: boolean
}

export function useCompanyData(ticker: string | null, companyName: string | null): UseCompanyDataResult {
  const [data, setData] = useState<CompanyData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isCached, setIsCached] = useState(false)

  const fetchData = useCallback(async (forceRefresh = false) => {
    if (!ticker || !companyName) {
      setData(null)
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError(null)

      const url = new URL(`/api/company/${ticker}`, window.location.origin)
      url.searchParams.set('name', companyName)
      if (forceRefresh) {
        url.searchParams.set('refresh', 'true')
      }

      const response = await fetch(url.toString())

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to fetch data')
      }

      const result = await response.json()
      setData(result)
      setIsCached(result.cached || false)
    } catch (err: any) {
      setError(err.message || 'Failed to fetch company data')
      setData(null)
    } finally {
      setLoading(false)
    }
  }, [ticker, companyName])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const refresh = useCallback(async () => {
    await fetchData(true)
  }, [fetchData])

  return {
    data,
    loading,
    error,
    refresh,
    isCached,
  }
}

export default useCompanyData
