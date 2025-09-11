'use client'

import React from 'react'
import { cn } from '@/lib/utils'

interface AnalyticsCardProps {
  readonly metric: number
  readonly label: string
  readonly title: string
  readonly narrative: string
  readonly className?: string
}

export const AnalyticsCard: React.FC<AnalyticsCardProps> = ({
  metric,
  label,
  title,
  narrative,
  className
}) => {
  return (
    <div className={cn(
      "bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow",
      className
    )}>
      <div className="text-3xl font-bold text-[#FF6B6B] mb-2">
        {metric.toLocaleString()}
      </div>
      <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">
        {label}
      </div>
      <div className="text-lg font-semibold text-gray-800 mb-3">
        {title}
      </div>
      <div className="text-sm text-gray-600 leading-relaxed">
        {narrative}
      </div>
    </div>
  )
}