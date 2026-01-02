'use client'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import type { PricePoint } from '@/types'
import { formatCurrency } from '@/lib/utils'
import ChartWrapper from './ChartWrapper'

interface PriceChartProps {
  data: PricePoint[]
}

export default function PriceChart({ data }: PriceChartProps) {
  if (data.length === 0) {
    return (
      <ChartWrapper title="Stock Price History">
        <div className="h-full flex items-center justify-center text-slate-500">
          No price history available
        </div>
      </ChartWrapper>
    )
  }

  // Format dates for display
  const formattedData = data.map((point) => ({
    ...point,
    displayDate: new Date(point.date).toLocaleDateString('en-US', {
      month: 'short',
      year: '2-digit',
    }),
  }))

  return (
    <ChartWrapper title="Stock Price History">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={formattedData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis
            dataKey="displayDate"
            stroke="#64748b"
            fontSize={12}
            tickLine={false}
          />
          <YAxis
            stroke="#64748b"
            fontSize={12}
            tickLine={false}
            tickFormatter={(value) => `$${value.toFixed(0)}`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1e293b',
              border: '1px solid #334155',
              borderRadius: '8px',
              color: '#f8fafc',
            }}
            formatter={(value: number) => [formatCurrency(value), 'Price']}
            labelFormatter={(label) => label}
          />
          <Line
            type="monotone"
            dataKey="price"
            stroke="#10b981"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 6, fill: '#10b981' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartWrapper>
  )
}
