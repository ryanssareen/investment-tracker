'use client'

import { ReactNode } from 'react'

interface ChartWrapperProps {
  title: string
  children: ReactNode
  className?: string
}

export default function ChartWrapper({ title, children, className = '' }: ChartWrapperProps) {
  return (
    <div className={`bg-background-tertiary rounded-lg p-4 ${className}`}>
      <h3 className="text-sm font-medium text-slate-400 mb-4">{title}</h3>
      <div className="h-64">
        {children}
      </div>
    </div>
  )
}
