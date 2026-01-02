'use client'

import { useState } from 'react'
import { Button, Input } from '@/components/ui'
import { isValidTicker } from '@/lib/utils'

interface AddCompanyFormProps {
  onSubmit: (ticker: string, name: string) => Promise<void>
  onCancel: () => void
}

export default function AddCompanyForm({ onSubmit, onCancel }: AddCompanyFormProps) {
  const [ticker, setTicker] = useState('')
  const [name, setName] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    const upperTicker = ticker.toUpperCase().trim()

    if (!upperTicker) {
      setError('Ticker symbol is required')
      return
    }

    if (!isValidTicker(upperTicker)) {
      setError('Invalid ticker symbol. Use formats like AAPL, RELIANCE.NS, TCS.BO')
      return
    }

    if (!name.trim()) {
      setError('Company name is required')
      return
    }

    try {
      setIsLoading(true)
      await onSubmit(upperTicker, name.trim())
    } catch (err: any) {
      setError(err.message || 'Failed to add company')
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
        label="Ticker Symbol"
        value={ticker}
        onChange={(e) => setTicker(e.target.value.toUpperCase())}
        placeholder="e.g., AAPL or RELIANCE.NS"
        required
      />

      <Input
        label="Company Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="e.g., Apple Inc."
        required
      />

      <div className="flex gap-3 pt-2">
        <Button type="button" variant="ghost" onClick={onCancel} className="flex-1">
          Cancel
        </Button>
        <Button type="submit" isLoading={isLoading} className="flex-1">
          Add Company
        </Button>
      </div>
    </form>
  )
}
