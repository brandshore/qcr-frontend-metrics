import type { MetricsResponse, Paper, RefreshResponse } from '@/types/metrics'

const baseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'

const getMetrics = async (): Promise<MetricsResponse> => {
  const response = await fetch(`${baseURL}/api/metrics`)
  if (!response.ok) {
    throw new Error(`Failed to fetch metrics: ${response.statusText}`)
  }
  return response.json()
}

const refreshData = async (): Promise<RefreshResponse> => {
  const response = await fetch(`${baseURL}/api/refresh`, {
    method: 'POST',
  })
  if (!response.ok) {
    throw new Error(`Failed to refresh data: ${response.statusText}`)
  }
  return response.json()
}

const reanalyzeData = async (mode: 'all' | 'other' | 'unanalyzed' = 'other'): Promise<RefreshResponse> => {
  const response = await fetch(`${baseURL}/api/reanalyze`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ mode }),
  })
  if (!response.ok) {
    throw new Error(`Failed to start reanalysis: ${response.statusText}`)
  }
  return response.json()
}

const analyzeUnanalyzed = async (): Promise<RefreshResponse> => {
  const response = await fetch(`${baseURL}/api/analyze-unanalyzed`, {
    method: 'POST',
  })
  if (!response.ok) {
    throw new Error(`Failed to analyze unanalyzed papers: ${response.statusText}`)
  }
  return response.json()
}

const getPapers = async (framework?: string, limit = 20): Promise<Paper[]> => {
  const url = new URL(`${baseURL}/api/papers`)
  if (framework) url.searchParams.set('framework', framework)
  url.searchParams.set('limit', limit.toString())
  
  const response = await fetch(url.toString())
  if (!response.ok) {
    throw new Error(`Failed to fetch papers: ${response.statusText}`)
  }
  return response.json()
}

const getAnalytics = async (): Promise<{
  readonly [key: string]: unknown
}> => {
  const response = await fetch(`${baseURL}/api/analytics`)
  if (!response.ok) {
    throw new Error(`Failed to fetch analytics: ${response.statusText}`)
  }
  return response.json()
}

const getSimilarPapers = async (paperId: string): Promise<{
  targetPaper: string
  similarPapers: Paper[]
}> => {
  const response = await fetch(`${baseURL}/api/papers/${paperId}/similar`)
  if (!response.ok) {
    throw new Error(`Failed to fetch similar papers: ${response.statusText}`)
  }
  return response.json()
}

const healthCheck = async (): Promise<{ status: string; timestamp: string }> => {
  const response = await fetch(`${baseURL}/api/health/liveness`)
  if (!response.ok) {
    throw new Error(`Health check failed: ${response.statusText}`)
  }
  return response.json()
}

export const metricsAPI = {
  getMetrics,
  refreshData,
  reanalyzeData,
  analyzeUnanalyzed,
  getPapers,
  getAnalytics,
  getSimilarPapers,
  healthCheck
}