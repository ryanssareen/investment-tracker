import { formatPercent, formatRatio, getValueColor } from '@/lib/utils'

interface MetricCardProps {
  label: string
  value: number | null
  type: 'ratio' | 'percent'
  description?: string
}

export default function MetricCard({ label, value, type, description }: MetricCardProps) {
  const formattedValue = type === 'percent' ? formatPercent(value) : formatRatio(value)
  const colorClass = type === 'percent' ? getValueColor(value) : 'text-slate-100'

  return (
    <div className="bg-background-tertiary rounded-lg p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-400 mb-1">{label}</p>
          <p className={`text-2xl font-bold ${colorClass}`}>{formattedValue}</p>
        </div>
        {type === 'percent' && value !== null && (
          <div className={`mt-1 ${value >= 0 ? 'text-positive' : 'text-negative'}`}>
            {value >= 0 ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" />
              </svg>
            )}
          </div>
        )}
      </div>
      {description && (
        <p className="text-xs text-slate-500 mt-2">{description}</p>
      )}
    </div>
  )
}
