'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '@/context/AuthContext'
import {
  getWatchlists,
  createWatchlist,
  updateWatchlist,
  deleteWatchlist,
  getCompaniesInWatchlist,
  addCompanyToWatchlist,
  deleteCompany,
} from '@/lib/firestore'
import type { Watchlist, Company } from '@/types'

export function useWatchlists() {
  const { user } = useAuth()
  const [watchlists, setWatchlists] = useState<Watchlist[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchWatchlists = useCallback(async () => {
    if (!user) {
      setWatchlists([])
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError(null)
      const data = await getWatchlists(user.uid)
      setWatchlists(data)
    } catch (err: any) {
      setError(err.message || 'Failed to fetch watchlists')
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => {
    fetchWatchlists()
  }, [fetchWatchlists])

  const addWatchlist = async (name: string, description: string) => {
    if (!user) throw new Error('Must be logged in')

    try {
      const id = await createWatchlist(user.uid, name, description)
      await fetchWatchlists()
      return id
    } catch (err: any) {
      throw new Error(err.message || 'Failed to create watchlist')
    }
  }

  const editWatchlist = async (id: string, data: { name?: string; description?: string }) => {
    try {
      await updateWatchlist(id, data)
      await fetchWatchlists()
    } catch (err: any) {
      throw new Error(err.message || 'Failed to update watchlist')
    }
  }

  const removeWatchlist = async (id: string) => {
    try {
      await deleteWatchlist(id)
      await fetchWatchlists()
    } catch (err: any) {
      throw new Error(err.message || 'Failed to delete watchlist')
    }
  }

  return {
    watchlists,
    loading,
    error,
    addWatchlist,
    editWatchlist,
    removeWatchlist,
    refetch: fetchWatchlists,
  }
}

export function useWatchlistCompanies(watchlistId: string | null) {
  const [companies, setCompanies] = useState<Company[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchCompanies = useCallback(async () => {
    if (!watchlistId) {
      setCompanies([])
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError(null)
      const data = await getCompaniesInWatchlist(watchlistId)
      setCompanies(data)
    } catch (err: any) {
      setError(err.message || 'Failed to fetch companies')
    } finally {
      setLoading(false)
    }
  }, [watchlistId])

  useEffect(() => {
    fetchCompanies()
  }, [fetchCompanies])

  const addCompany = async (ticker: string, name: string) => {
    if (!watchlistId) throw new Error('No watchlist selected')

    try {
      const id = await addCompanyToWatchlist(watchlistId, ticker, name)
      await fetchCompanies()
      return id
    } catch (err: any) {
      throw new Error(err.message || 'Failed to add company')
    }
  }

  const removeCompany = async (companyId: string) => {
    try {
      await deleteCompany(companyId)
      await fetchCompanies()
    } catch (err: any) {
      throw new Error(err.message || 'Failed to remove company')
    }
  }

  return {
    companies,
    loading,
    error,
    addCompany,
    removeCompany,
    refetch: fetchCompanies,
  }
}
