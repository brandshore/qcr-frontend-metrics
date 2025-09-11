import { useState, useCallback, useEffect, useMemo } from 'react'
import { DashboardState, PublicationGrowthData, MetricsResponse } from '@/types/metrics'
import { metricsAPI } from '@/lib/api'
import { transformToEvidenceCards } from '@/utils/transforms'

const initialState: DashboardState = {
  loading: true,
  error: null,
  evidenceCards: [],
  chartData: [],
  metricsData: null,
  selectedSource: 'arxiv',
  dateRange: {
    start: '',
    end: ''
  }
}

export const useDashboard = () => {
  const [state, setState] = useState<DashboardState>(initialState)

  const evidenceCards = useMemo(() => {
    return state.metricsData ? transformToEvidenceCards(state.metricsData, state.selectedSource) : []
  }, [state.metricsData, state.selectedSource])

  const transformToChartData = useCallback((data: MetricsResponse): PublicationGrowthData[] => {
    if (!data.trend?.dates || !data.trend?.counts) return []
    
    return data.trend.dates.map((date, index) => ({
      month: new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      publications: data.trend.counts[index] || 0,
      cumulative: data.trend.counts.slice(0, index + 1).reduce((sum, count) => sum + count, 0)
    }))
  }, [])

  const fetchDashboardData = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: null }))
    try {
      const response = await metricsAPI.getMetrics()
      const chartData = transformToChartData(response)
      
      setState(prev => ({
        ...prev,
        evidenceCards: [],
        chartData,
        metricsData: response,
        loading: false,
        error: null
      }))
    } catch (error) {
      setState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Failed to fetch dashboard data',
        loading: false
      }))
    }
  }, [transformToChartData])

  const setDateRange = useCallback((start: string, end: string) => {
    setState(prev => ({
      ...prev,
      dateRange: { start, end }
    }))
  }, [])

  const setSelectedSource = useCallback((source: 'arxiv' | 'linkedin' | 'all') => {
    setState(prev => ({ ...prev, selectedSource: source }))
  }, [])

  const filteredEvidenceCards = useMemo(() => {
    return evidenceCards
  }, [evidenceCards])

  useEffect(() => {
    const now = new Date()
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
    
    setState(prev => ({
      ...prev,
      dateRange: {
        start: thirtyDaysAgo.toISOString().split('T')[0],
        end: now.toISOString().split('T')[0]
      }
    }))
    
    fetchDashboardData()
  }, [fetchDashboardData])

  const refreshData = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: null }))
    try {
      await metricsAPI.refreshData()
      await fetchDashboardData()
    } catch (error) {
      setState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Failed to refresh data',
        loading: false
      }))
    }
  }, [fetchDashboardData])

  const reanalyzeData = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: null }))
    try {
      await metricsAPI.reanalyzeData()
      await fetchDashboardData()
    } catch (error) {
      setState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Failed to reanalyze data',
        loading: false
      }))
    }
  }, [fetchDashboardData])

  return {
    ...state,
    filteredEvidenceCards,
    fetchDashboardData,
    setDateRange,
    setSelectedSource,
    refetch: fetchDashboardData,
    refreshData,
    reanalyzeData,
    stats: state.metricsData?.stats || null
  }
}