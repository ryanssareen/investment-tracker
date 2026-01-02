'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useWatchlists } from '@/hooks/useWatchlists'
import { Button, Loading, Modal } from '@/components/ui'
import { EmptyState } from '@/components/ui/ErrorMessage'
import WatchlistForm from '@/components/watchlist/WatchlistForm'
import WatchlistCard from '@/components/watchlist/WatchlistCard'

export default function DashboardPage() {
  const { watchlists, loading, error, addWatchlist, editWatchlist, removeWatchlist } = useWatchlists()
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [editingWatchlist, setEditingWatchlist] = useState<{ id: string; name: string; description: string } | null>(null)

  const handleCreate = async (name: string, description: string) => {
    await addWatchlist(name, description)
    setIsCreateModalOpen(false)
  }

  const handleEdit = async (name: string, description: string) => {
    if (!editingWatchlist) return
    await editWatchlist(editingWatchlist.id, { name, description })
    setEditingWatchlist(null)
  }

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this watchlist? All companies in it will also be removed.')) {
      await removeWatchlist(id)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loading size="lg" />
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">My Watchlists</h1>
          <p className="text-slate-400 mt-1">Track and manage your investment portfolios</p>
        </div>
        <Button onClick={() => setIsCreateModalOpen(true)}>
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Watchlist
        </Button>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {watchlists.length === 0 ? (
        <EmptyState
          icon={
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          }
          title="No watchlists yet"
          description="Create your first watchlist to start tracking companies"
          action={
            <Button onClick={() => setIsCreateModalOpen(true)}>Create Watchlist</Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {watchlists.map((watchlist) => (
            <WatchlistCard
              key={watchlist.id}
              watchlist={watchlist}
              onEdit={() => setEditingWatchlist({
                id: watchlist.id,
                name: watchlist.name,
                description: watchlist.description,
              })}
              onDelete={() => handleDelete(watchlist.id)}
            />
          ))}
        </div>
      )}

      {/* Create Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Create Watchlist"
      >
        <WatchlistForm
          onSubmit={handleCreate}
          onCancel={() => setIsCreateModalOpen(false)}
        />
      </Modal>

      {/* Edit Modal */}
      <Modal
        isOpen={!!editingWatchlist}
        onClose={() => setEditingWatchlist(null)}
        title="Edit Watchlist"
      >
        {editingWatchlist && (
          <WatchlistForm
            initialName={editingWatchlist.name}
            initialDescription={editingWatchlist.description}
            onSubmit={handleEdit}
            onCancel={() => setEditingWatchlist(null)}
            submitLabel="Save Changes"
          />
        )}
      </Modal>
    </div>
  )
}
