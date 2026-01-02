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
import type { PEPoint } from '@/types'
import ChartWrapper from './ChartWrapper'

interface PERatioChartProps {
  data: PEPoint[]
}

export default function PERatioChart({ data }: PERatioChartProps) {
  if (data.length === 0) {
    return (
      <ChartWrapper title="P/E Ratio History">
        <div className="h-full flex items-center justify-center text-slate-500">
          No P/E history available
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
    <ChartWrapper title="P/E Ratio History">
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
            tickFormatter={(value) => value.toFixed(1)}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1e293b',
              border: '1px solid #334155',
              borderRadius: '8px',
              color: '#f8fafc',
            }}
            formatter={(value: number) => [value.toFixed(2), 'P/E Ratio']}
            labelFormatter={(label) => label}
          />
          <Line
            type="monotone"
            dataKey="pe"
            stroke="#6366f1"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 6, fill: '#6366f1' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartWrapper>
  )
}
