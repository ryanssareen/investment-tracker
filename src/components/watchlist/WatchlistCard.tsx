'use client'

import Link from 'next/link'
import { Card } from '@/components/ui'
import type { Watchlist } from '@/types'
import { formatDate } from '@/lib/utils'

interface WatchlistCardProps {
  watchlist: Watchlist
  onEdit: () => void
  onDelete: () => void
}

export default function WatchlistCard({ watchlist, onEdit, onDelete }: WatchlistCardProps) {
  return (
    <Card variant="bordered" className="hover:border-slate-600 transition-colors group">
      <Link href={`/dashboard/${watchlist.id}`} className="block">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-semibold text-slate-100 group-hover:text-primary-400 transition-colors">
            {watchlist.name}
          </h3>
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.preventDefault()
                onEdit()
              }}
              className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-700 rounded transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button
              onClick={(e) => {
                e.preventDefault()
                onDelete()
              }}
              className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-slate-700 rounded transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>

        {watchlist.description && (
          <p className="text-slate-400 text-sm mb-4 line-clamp-2">
            {watchlist.description}
          </p>
        )}

        <div className="flex items-center text-xs text-slate-500">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Created {formatDate(watchlist.createdAt.toDate())}
        </div>
      </Link>
    </Card>
  )
}
