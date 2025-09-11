'use client'

import React, { useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface FrameworkEcosystemListProps {
  readonly data: Record<string, number>
  readonly className?: string
  readonly source?: 'arxiv' | 'linkedin'
}

export const FrameworkEcosystemList: React.FC<FrameworkEcosystemListProps> = ({ 
  data, 
  className,
  source = 'arxiv'
}) => {
  const frameworkStats = useMemo(() => {
    const sortedFrameworks = Object.entries(data || {})
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
    
    const total = Object.values(data || {}).reduce((sum, count) => sum + count, 0)
    
    return sortedFrameworks.map(([name, count], index) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      count,
      percentage: total > 0 ? Math.round((count / total) * 100) : 0,
      rank: index + 1
    }))
  }, [data])

  const getColor = () => {
    return source === 'linkedin' ? '#0077b5' : '#FF6B6B'
  }

  return (
    <Card className={cn("border-0 shadow-sm", className)}>
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-900">
          Framework Ecosystem
        </CardTitle>
        <p className="text-sm text-gray-600">
          Quantum software platform adoption
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {frameworkStats.map((framework) => (
            <div key={framework.name} className="relative">
              <div 
                className="absolute inset-0 rounded-lg opacity-10"
                style={{ 
                  backgroundColor: getColor(),
                  width: `${framework.percentage}%`
                }}
              />
              <div className="relative flex items-center justify-between p-3">
                <div className="flex items-center gap-3">
                  <div 
                    className="flex items-center justify-center w-8 h-8 rounded-full text-white font-semibold text-sm"
                    style={{ backgroundColor: getColor() }}
                  >
                    {framework.rank}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">
                      {framework.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {framework.count} papers
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div 
                    className="text-lg font-bold"
                    style={{ color: getColor() }}
                  >
                    {framework.percentage}%
                  </div>
                  <div className="text-xs text-gray-500">
                    market share
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {frameworkStats.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No framework data available
          </div>
        )}

        {frameworkStats.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-xs text-gray-500">
              {Object.keys(data || {}).length} distinct frameworks demonstrate ecosystem diversity
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}