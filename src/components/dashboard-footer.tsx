'use client'

import React, { useMemo } from 'react'
import { cn } from '@/lib/utils'

interface DashboardFooterProps {
  readonly lastUpdate?: string
  readonly dataCoverage?: number
  readonly className?: string
}

export const DashboardFooter: React.FC<DashboardFooterProps> = ({
  lastUpdate,
  dataCoverage = 0,
  className
}) => {
  const formattedDate = useMemo(() => {
    if (!lastUpdate) {
      return '--'
    }
    try {
      const date = new Date(lastUpdate)
      return date.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    } catch {
      return lastUpdate
    }
  }, [lastUpdate])

  return (
    <footer className={cn(
      "rounded-xl border border-gray-200 bg-slate-100",
      className
    )}>
      <div className="px-6 py-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-sm text-slate-600">
            ArXiv Publications • LinkedIn Activity • LLM Analysis
          </div>
          
          <div className="text-sm text-slate-600 text-center sm:text-right">
            <div>
              Last Updated: <span className="text-slate-800">{formattedDate}</span>
            </div>
            <div>
              Data Coverage: <span className="text-slate-800 font-medium">{dataCoverage}%</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}