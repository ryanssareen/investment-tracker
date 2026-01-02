import { Timestamp } from 'firebase/firestore'

// User types
export interface User {
  uid: string
  email: string
  displayName: string | null
  createdAt: Timestamp
}

// Watchlist types
export interface Watchlist {
  id: string
  userId: string
  name: string
  description: string
  createdAt: Timestamp
  updatedAt: Timestamp
}

export interface WatchlistFormData {
  name: string
  description: string
}

// Company types
export interface Company {
  id: string
  watchlistId: string
  ticker: string
  name: string
  addedAt: Timestamp
}

export interface CompanyFormData {
  ticker: string
  name: string
}

// Financial metrics
export interface CompanyMetrics {
  pb: number | null  // Price-to-Book ratio
  pe: number | null  // Price-to-Earnings ratio
  cagr: number | null  // Compound Annual Growth Rate (%)
  salesGrowthVariance5yr: number | null  // 5-year sales growth variance (%)
  salesGrowthVariance3yr: number | null  // 3-year sales growth variance (%)
  roce: number | null  // Return on Capital Employed (%)
}

// Price history point
export interface PricePoint {
  date: string  // ISO date string
  price: number
}

// P/E history point
export interface PEPoint {
  date: string  // ISO date string
  pe: number
}

// Full company data (cached in Firestore)
export interface CompanyData {
  ticker: string
  name: string
  lastFetched: Timestamp
  metrics: CompanyMetrics
  priceHistory: PricePoint[]
  peHistory: PEPoint[]
}

// API Response types
export interface GroqSearchResult {
  metrics: CompanyMetrics
  priceHistory: PricePoint[]
  peHistory: PEPoint[]
}

// Auth types
export interface AuthState {
  user: User | null
  loading: boolean
  error: string | null
}

// UI State types
export interface LoadingState {
  isLoading: boolean
  error: string | null
}
