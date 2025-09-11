import { useState, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { metricsAPI } from '@/lib/api'
import { transformToEvidenceCards } from '@/utils/transforms'
import type { PublicationGrowthData, MetricsResponse } from '@/types/metrics'

export const useDashboardQuery = () => {
  const [selectedSource, setSelectedSource] = useState<'arxiv' | 'linkedin' | 'all'>('arxiv')

  const { data: metricsData, isLoading, error, refetch } = useQuery({
    queryKey: ['dashboard-metrics'],
    queryFn: () => metricsAPI.getMetrics(),
    staleTime: 6 * 60 * 60 * 1000,
    gcTime: 24 * 60 * 60 * 1000
  })

  const filteredEvidenceCards = useMemo(() => {
    if (!metricsData) return []
    return transformToEvidenceCards(metricsData, selectedSource)
  }, [metricsData, selectedSource])

  const transformToChartData = (data: MetricsResponse): PublicationGrowthData[] => {
    if (!data.trend?.dates || !data.trend?.counts) return []
    
    return data.trend.dates.map((date, index) => ({
      month: new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      publications: data.trend.counts[index] || 0,
      cumulative: data.trend.counts.slice(0, index + 1).reduce((sum, count) => sum + count, 0)
    }))
  }

  const chartData = useMemo(() => {
    if (!metricsData) return []
    return transformToChartData(metricsData)
  }, [metricsData])

  return {
    loading: isLoading,
    error: error ? (error instanceof Error ? error.message : 'Failed to load metrics') : null,
    filteredEvidenceCards,
    chartData,
    metricsData,
    selectedSource,
    setSelectedSource,
    refetch,
    stats: metricsData?.stats
  }
}