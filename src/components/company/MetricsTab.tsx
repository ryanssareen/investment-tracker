import type { CompanyMetrics } from '@/types'
import MetricCard from './MetricCard'

interface MetricsTabProps {
  metrics: CompanyMetrics
}

export default function MetricsTab({ metrics }: MetricsTabProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <MetricCard
        label="P/B Ratio"
        value={metrics.pb}
        type="ratio"
        description="Price-to-Book: Market value relative to book value"
      />
      <MetricCard
        label="P/E Ratio"
        value={metrics.pe}
        type="ratio"
        description="Price-to-Earnings: Stock price relative to earnings per share"
      />
      <MetricCard
        label="CAGR"
        value={metrics.cagr}
        type="percent"
        description="5-year Compound Annual Growth Rate"
      />
      <MetricCard
        label="Sales Growth (5Y)"
        value={metrics.salesGrowthVariance5yr}
        type="percent"
        description="5-year sales/revenue growth variance"
      />
      <MetricCard
        label="Sales Growth (3Y)"
        value={metrics.salesGrowthVariance3yr}
        type="percent"
        description="3-year sales/revenue growth variance"
      />
      <MetricCard
        label="ROCE"
        value={metrics.roce}
        type="percent"
        description="Return on Capital Employed"
      />
    </div>
  )
}
