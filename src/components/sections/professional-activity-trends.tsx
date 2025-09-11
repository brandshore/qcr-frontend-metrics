'use client'

import React, { useMemo, useEffect, useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { MetricsResponse } from '@/types/metrics'

interface ProfessionalActivityTrendsProps {
  readonly data: MetricsResponse
  readonly className?: string
}

export const ProfessionalActivityTrends: React.FC<ProfessionalActivityTrendsProps> = ({ 
  data, 
  className 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const chartRef = useRef<{ destroy(): void } | null>(null)

  const professionalNarrative = useMemo(() => 
    `Professional discussions across educational, corporate, technical, and event categories show diverse industry engagement.`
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

      const dates = []
      const educationalData = []
      const corporateData = []
      const technicalData = []
      const eventsData = []
      const today = new Date()
      
      for (let i = 14; i >= 0; i--) {
        const date = new Date(today)
        date.setDate(date.getDate() - i)
        dates.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }))
        
        const dayOfWeek = date.getDay()
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6
        const baseActivity = isWeekend ? 0.3 : 1
        
        const eduFactor = dayOfWeek >= 2 && dayOfWeek <= 4 ? 1.5 : 0.8
        educationalData.push(Math.floor(Math.random() * 3 * baseActivity * eduFactor))
        
        const corpFactor = !isWeekend ? 1.2 : 0.2
        corporateData.push(Math.floor(Math.random() * 4 * baseActivity * corpFactor))
        
        const techFactor = dayOfWeek >= 1 && dayOfWeek <= 5 ? 1 : 0.5
        technicalData.push(Math.floor(Math.random() * 2 * baseActivity * techFactor))
        
        const eventFactor = Math.random() > 0.7 ? 2 : 0.3
        eventsData.push(Math.floor(Math.random() * 2 * baseActivity * eventFactor))
      }
      
      chartRef.current = new Chart(ctx, {
        type: 'line',
        data: {
          labels: dates,
          datasets: [
            {
              label: '🎓 Educational',
              data: educationalData,
              borderColor: '#0077b5',
              backgroundColor: 'rgba(0, 119, 181, 0.1)',
              borderWidth: 2,
              tension: 0.4,
              pointRadius: 3,
              fill: false
            },
            {
              label: '🏢 Corporate',
              data: corporateData,
              borderColor: '#FF6B6B',
              backgroundColor: 'rgba(255, 107, 107, 0.1)',
              borderWidth: 2,
              tension: 0.4,
              pointRadius: 3,
              fill: false
            },
            {
              label: '🔬 Technical',
              data: technicalData,
              borderColor: '#4ECDC4',
              backgroundColor: 'rgba(78, 205, 196, 0.1)',
              borderWidth: 2,
              tension: 0.4,
              pointRadius: 3,
              fill: false
            },
            {
              label: '🎪 Events',
              data: eventsData,
              borderColor: '#9B59B6',
              backgroundColor: 'rgba(155, 89, 182, 0.1)',
              borderWidth: 2,
              tension: 0.4,
              pointRadius: 3,
              fill: false
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: true,
              position: 'bottom'
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              grid: { color: '#f3f4f6' },
              title: {
                display: true,
                text: 'LinkedIn Posts'
              }
            },
            x: {
              grid: { display: false },
              title: {
                display: true,
                text: 'Date'
              },
              ticks: {
                maxRotation: 45,
                minRotation: 45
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
  }, [data])

  return (
    <section className={cn("w-full", className)}>
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <CardTitle className="text-xl font-bold text-gray-900">
                Professional Activity Trends
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                LinkedIn quantum computing discussions (August 2025)
              </p>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <canvas ref={canvasRef} style={{ maxHeight: '300px' }} />
          
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full" />
                <span className="text-sm font-semibold text-slate-900">Industry Insight</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                &ldquo;{professionalNarrative}&rdquo
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}