'use client'

import { useState } from 'react'
import { Button, Input } from '@/components/ui'

interface WatchlistFormProps {
  initialName?: string
  initialDescription?: string
  onSubmit: (name: string, description: string) => Promise<void>
  onCancel: () => void
  submitLabel?: string
}

export default function WatchlistForm({
  initialName = '',
  initialDescription = '',
  onSubmit,
  onCancel,
  submitLabel = 'Create Watchlist',
}: WatchlistFormProps) {
  const [name, setName] = useState(initialName)
  const [description, setDescription] = useState(initialDescription)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!name.trim()) {
      setError('Name is required')
      return
    }

    try {
      setIsLoading(true)
      await onSubmit(name.trim(), description.trim())
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      <Input
        label="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="e.g., Tech Stocks"
        required
      />

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Description (optional)
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add a description for this watchlist..."
          rows={3}
          className="w-full px-4 py-3 bg-background-secondary border border-slate-600 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors resize-none"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="button" variant="ghost" onClick={onCancel} className="flex-1">
          Cancel
        </Button>
        <Button type="submit" isLoading={isLoading} className="flex-1">
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}
