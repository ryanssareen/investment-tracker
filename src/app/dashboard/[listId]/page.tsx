'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { useWatchlistCompanies } from '@/hooks/useWatchlists'
import { getWatchlist } from '@/lib/firestore'
import { Button, Loading, Modal } from '@/components/ui'
import { EmptyState } from '@/components/ui/ErrorMessage'
import { CompanyList, AddCompanyForm } from '@/components/watchlist'
import type { Watchlist } from '@/types'

export default function WatchlistPage() {
  const params = useParams()
  const router = useRouter()
  const listId = params.listId as string

  const [watchlist, setWatchlist] = useState<Watchlist | null>(null)
  const [watchlistLoading, setWatchlistLoading] = useState(true)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)

  const { companies, loading: companiesLoading, error, addCompany, removeCompany } = useWatchlistCompanies(listId)

  useEffect(() => {
    async function fetchWatchlist() {
      try {
        const data = await getWatchlist(listId)
        if (!data) {
          router.push('/dashboard')
          return
        }
        setWatchlist(data)
      } catch (err) {
        console.error('Failed to fetch watchlist:', err)
        router.push('/dashboard')
      } finally {
        setWatchlistLoading(false)
      }
    }

    fetchWatchlist()
  }, [listId, router])

  const handleAddCompany = async (ticker: string, name: string) => {
    await addCompany(ticker, name)
    setIsAddModalOpen(false)
  }

  if (watchlistLoading || companiesLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loading size="lg" />
      </div>
    )
  }

  if (!watchlist) {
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
        <span className="text-slate-200">{watchlist.name}</span>
      </nav>

      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">{watchlist.name}</h1>
          {watchlist.description && (
            <p className="text-slate-400 mt-1">{watchlist.description}</p>
          )}
          <p className="text-sm text-slate-500 mt-2">
            {companies.length} {companies.length === 1 ? 'company' : 'companies'}
          </p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Company
        </Button>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {/* Company List */}
      {companies.length === 0 ? (
        <EmptyState
          icon={
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          }
          title="No companies yet"
          description="Add companies to this watchlist to track their performance"
          action={
            <Button onClick={() => setIsAddModalOpen(true)}>Add Company</Button>
          }
        />
      ) : (
        <CompanyList
          companies={companies}
          watchlistId={listId}
          onRemove={removeCompany}
        />
      )}

      {/* Add Company Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Company"
      >
        <AddCompanyForm
          onSubmit={handleAddCompany}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>
    </div>
  )
}
