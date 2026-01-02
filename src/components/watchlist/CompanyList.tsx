'use client'

import Link from 'next/link'
import { Card } from '@/components/ui'
import type { Company } from '@/types'

interface CompanyListProps {
  companies: Company[]
  watchlistId: string
  onRemove: (companyId: string) => void
}

export default function CompanyList({ companies, watchlistId, onRemove }: CompanyListProps) {
  return (
    <div className="space-y-3">
      {companies.map((company) => (
        <Card
          key={company.id}
          variant="bordered"
          className="hover:border-slate-600 transition-colors group p-4"
        >
          <div className="flex items-center justify-between">
            <Link
              href={`/dashboard/${watchlistId}/${company.id}`}
              className="flex-1 flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-primary-500/20 rounded-lg flex items-center justify-center">
                <span className="text-primary-400 font-bold text-sm">
                  {company.ticker.slice(0, 2)}
                </span>
              </div>
              <div>
                <h3 className="font-semibold text-slate-100 group-hover:text-primary-400 transition-colors">
                  {company.ticker}
                </h3>
                <p className="text-sm text-slate-400">{company.name}</p>
              </div>
            </Link>

            <div className="flex items-center gap-2">
              <Link
                href={`/dashboard/${watchlistId}/${company.id}`}
                className="px-3 py-1.5 text-sm text-primary-400 hover:text-primary-300 hover:bg-primary-500/10 rounded-lg transition-colors"
              >
                View Details
              </Link>
              <button
                onClick={() => {
                  if (confirm(`Remove ${company.name} from this watchlist?`)) {
                    onRemove(company.id)
                  }
                }}
                className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-700 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
