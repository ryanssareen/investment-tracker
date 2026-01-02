'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { getCompany, getWatchlist } from '@/lib/firestore'
import { useCompanyData } from '@/hooks/useCompanyData'
import { Button, Loading } from '@/components/ui'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs'
import ErrorMessage from '@/components/ui/ErrorMessage'
import { MetricsTab } from '@/components/company'
import { PriceChart, PERatioChart } from '@/components/charts'
import type { Company, Watchlist } from '@/types'

export default function CompanyDetailPage() {
  const params = useParams()
  const router = useRouter()
  const listId = params.listId as string
  const companyId = params.companyId as string

  const [company, setCompany] = useState<Company | null>(null)
  const [watchlist, setWatchlist] = useState<Watchlist | null>(null)
  const [pageLoading, setPageLoading] = useState(true)

  const { data, loading: dataLoading, error, refresh, isCached } = useCompanyData(
    company?.ticker || null,
    company?.name || null
  )

  useEffect(() => {
    async function fetchData() {
      try {
        const [companyData, watchlistData] = await Promise.all([
          getCompany(companyId),
          getWatchlist(listId),
        ])

        if (!companyData || !watchlistData) {
          router.push('/dashboard')
          return
        }

        setCompany(companyData)
        setWatchlist(watchlistData)
      } catch (err) {
        console.error('Failed to fetch data:', err)
        router.push('/dashboard')
      } finally {
        setPageLoading(false)
      }
    }

    fetchData()
  }, [companyId, listId, router])

  if (pageLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loading size="lg" />
      </div>
    )
  }

  if (!company || !watchlist) {
    return null
  }

  return (
    <div>
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-400 mb-6">
        <Link href="/dashboard" className="hover:text-slate-200 transition-colors">
          Watchlists
        </Link>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <Link href={`/dashboard/${listId}`} className="hover:text-slate-200 transition-colors">
          {watchlist.name}
        </Link>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-slate-200">{company.ticker}</span>
      </nav>

      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-primary-500/20 rounded-xl flex items-center justify-center">
            <span className="text-primary-400 font-bold text-lg">
              {company.ticker.slice(0, 2)}
            </span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-100">{company.ticker}</h1>
            <p className="text-slate-400">{company.name}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {isCached && (
            <span className="text-xs text-slate-500 bg-slate-700/50 px-2 py-1 rounded">
              Cached data
            </span>
          )}
          <Button
            variant="secondary"
            size="sm"
            onClick={refresh}
            isLoading={dataLoading}
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh Data
          </Button>
        </div>
      </div>

      {/* Content */}
      {error && (
        <ErrorMessage
          message={error}
          onRetry={refresh}
          className="mb-6"
        />
      )}

      {dataLoading && !data ? (
        <div className="flex flex-col items-center justify-center py-12 gap-4">
          <Loading size="lg" />
          <p className="text-slate-400">Fetching financial data...</p>
        </div>
      ) : data ? (
        <Tabs defaultValue="metrics">
          <TabsList className="mb-6">
            <TabsTrigger value="metrics">Key Metrics</TabsTrigger>
            <TabsTrigger value="charts">Charts</TabsTrigger>
          </TabsList>

          <TabsContent value="metrics">
            <MetricsTab metrics={data.metrics} />
          </TabsContent>

          <TabsContent value="charts">
            <div className="space-y-6">
              <PriceChart data={data.priceHistory || []} />
              <PERatioChart data={data.peHistory || []} />
            </div>
          </TabsContent>
        </Tabs>
      ) : (
        <div className="text-center py-12 text-slate-400">
          No data available. Click "Refresh Data" to fetch the latest information.
        </div>
      )}
    </div>
  )
}
