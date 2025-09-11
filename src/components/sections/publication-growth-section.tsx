'use client'

import React, { useMemo, useEffect, useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { AppConfig } from '@/config/app.config'
import type { MetricsResponse } from '@/types/metrics'

interface PublicationGrowthSectionProps {
  readonly data: MetricsResponse
  readonly className?: string
}

export const PublicationGrowthSection: React.FC<PublicationGrowthSectionProps> = ({ 
  data, 
  className 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const chartRef = useRef<{ destroy(): void } | null>(null)

  const grantNarrative = useMemo(() => 
    `The exponential growth in quantum computing research publications demonstrates urgent need for collaboration and knowledge-sharing platforms like QCRepository.`
  , [])


  useEffect(() => {
    if (!canvasRef.current) return

    const loadChart = async () => {
      if (typeof window === 'undefined') return
      
      const Chart = (await import('chart.js/auto')).default
      
      if (chartRef.current) {
        chartRef.current.destroy()
      }

      const ctx = canvasRef.current?.getContext('2d')
      if (!ctx) return

      const trendData = data.trend || {}
      const dates = trendData.dates || []
      const counts = trendData.counts || []
      
      const movingAverage = []
      for (let i = 0; i < counts.length; i++) {
        const start = Math.max(0, i - 6)
        const subset = counts.slice(start, i + 1)
        const avg = subset.reduce((a, b) => a + b, 0) / subset.length
        movingAverage.push(avg)
      }
      
      chartRef.current = new Chart(ctx, {
        type: 'line',
        data: {
          labels: dates.slice(-21),
          datasets: [
            {
              label: 'Daily Publications',
              data: counts.slice(-21),
              borderColor: AppConfig.CHART.TREND_COLORS.DAILY_PUBLICATIONS,
              backgroundColor: `${AppConfig.CHART.TREND_COLORS.DAILY_PUBLICATIONS}1A`,
              borderWidth: 1,
              fill: true,
              tension: 0.3
            },
            {
              label: '7-Day Trend',
              data: movingAverage.slice(-21),
              borderColor: AppConfig.CHART.TREND_COLORS.SEVEN_DAY_TREND,
              backgroundColor: 'transparent',
              borderWidth: 3,
              fill: false,
              tension: 0.4
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: true,
              position: AppConfig.CHART.LEGEND_POSITION as 'bottom'
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              grid: { color: '#f3f4f6' },
              title: {
                display: true,
                text: 'Papers Published'
              }
            },
            x: {
              grid: { display: false },
              title: {
                display: true,
                text: 'Date'
              },
              ticks: {
                maxRotation: AppConfig.CHART.DATE_ROTATION,
                minRotation: AppConfig.CHART.DATE_ROTATION
              }
            }
          }
        }
      })
    }

    loadChart()

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy()
      }
    }
  }, [data.trend])

  return (
    <section className={cn("w-full", className)}>
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <CardTitle className="text-xl font-bold text-gray-900">
                Publication Growth Trajectory
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Research velocity and trend analysis
              </p>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <canvas ref={canvasRef} style={{ maxHeight: `${AppConfig.CHART.MAX_HEIGHT}px` }} />
          
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-slate-600 rounded-full" />
                <span className="text-sm font-semibold text-slate-900">Grant Narrative</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                &ldquo;{grantNarrative}&rdquo
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}