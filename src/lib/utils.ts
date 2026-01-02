// Format a number as currency
export function formatCurrency(value: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

// Format a number as percentage
export function formatPercent(value: number | null, decimals = 2): string {
  if (value === null) return 'N/A'
  return `${value >= 0 ? '+' : ''}${value.toFixed(decimals)}%`
}

// Format a ratio value
export function formatRatio(value: number | null, decimals = 2): string {
  if (value === null) return 'N/A'
  return value.toFixed(decimals)
}

// Format a large number with abbreviations
export function formatNumber(value: number): string {
  if (value >= 1e12) return `${(value / 1e12).toFixed(2)}T`
  if (value >= 1e9) return `${(value / 1e9).toFixed(2)}B`
  if (value >= 1e6) return `${(value / 1e6).toFixed(2)}M`
  if (value >= 1e3) return `${(value / 1e3).toFixed(2)}K`
  return value.toFixed(2)
}

// Format a date
export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

// Get color for positive/negative values
export function getValueColor(value: number | null): string {
  if (value === null) return 'text-slate-400'
  return value >= 0 ? 'text-positive' : 'text-negative'
}

// Validate ticker symbol (supports US tickers and Indian .NS/.BO suffixes)
export function isValidTicker(ticker: string): boolean {
  // Allow formats: AAPL, RELIANCE.NS, TCS.BO, etc.
  return /^[A-Z]{1,20}(\.[A-Z]{1,3})?$/.test(ticker.toUpperCase())
}

// Debounce function
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null

  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

// Class name utility
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ')
}
