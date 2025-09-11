'use client'

import React, { useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface ResearchApplicationsChartProps {
  readonly data: Record<string, number>
  readonly className?: string
  readonly source?: 'arxiv' | 'linkedin'
}

export const ResearchApplicationsChart: React.FC<ResearchApplicationsChartProps> = ({ 
  data, 
  className,
  source = 'arxiv' 
}) => {
  const chartData = useMemo(() => {
    const sortedData = Object.entries(data || {})
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
    
    const maxValue = Math.max(...sortedData.map(([, value]) => value))
    
    return sortedData.map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1).replace(/_/g, ' '),
      value,
      percentage: maxValue > 0 ? (value / maxValue) * 100 : 0
    }))
  }, [data])

  const getBarColor = (index: number) => {
    if (source === 'linkedin') {
      const blueShades = [
        '#0077b5',
        '#0088cc',
        '#3399dd',
        '#66aadd',
        '#99ccee',
        '#cce7f5'
      ]
      return blueShades[index] || blueShades[blueShades.length - 1]
    }
    
    const redShades = [
      '#EF5350',
      '#F87171',
      '#FF6B6B',
      '#FF8A80',
      '#FFB3BA',
      '#FFCDD2'
    ]
    return redShades[index] || redShades[redShades.length - 1]
  }

  return (
    <Card className={cn("border-0 shadow-sm", className)}>
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-900">
          Research Applications
        </CardTitle>
        <p className="text-sm text-gray-600">
          Quantum computing application domains
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {chartData.map((item, index) => (
            <div key={item.name} className="space-y-1">
              <div className="flex justify-between items-center text-sm">
                <span className="font-medium text-gray-700">{item.name}</span>
                <span className="text-gray-600">{item.value}</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div 
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${item.percentage}%`,
                    backgroundColor: getBarColor(index)
                  }}
                />
              </div>
            </div>
          ))}
        </div>
        
        {chartData.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-xs text-gray-500">
              Diverse application areas demonstrate broad market opportunities
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}