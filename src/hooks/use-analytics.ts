import { useState, useEffect, useCallback, useMemo } from 'react'
import { metricsAPI } from '@/lib/api'

export interface AnalyticsFilters {
  readonly source: string
  readonly framework: string
  readonly maturity: string
}

export interface AnalyticsStats {
  readonly totalAnalyzed: number
  readonly frameworksDetected: number
  readonly totalApplications: number
}

export interface AnalyticsPaper {
  readonly id: string
  readonly title: string
  readonly authors: readonly string[]
  readonly published: string
  readonly analyzed: boolean
  readonly frameworks: readonly string[]
  readonly research_applications: readonly string[]
  readonly research_maturity: string
  readonly quantum_advantage?: string
  readonly hardware_platforms?: readonly string[]
  readonly qubit_technology?: string
  readonly algorithm_type?: string
  readonly summary?: string
  readonly source: 'arxiv' | 'linkedin'
  readonly arxiv_id?: string
  readonly url?: string
}

export const useAnalytics = () => {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [allPapers, setAllPapers] = useState<readonly AnalyticsPaper[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(10)
  const [filters, setFilters] = useState<AnalyticsFilters>({
    source: '',
    framework: '',
    maturity: ''
  })

  const filteredPapers = useMemo(() => {
    let filtered = [...allPapers].filter(paper => paper.analyzed)
    
    if (filters.source) {
      filtered = filtered.filter(paper => paper.source === filters.source)
    }
    
    if (filters.framework) {
      filtered = filtered.filter(paper => 
        paper.frameworks.includes(filters.framework)
      )
    }
    
    if (filters.maturity) {
      filtered = filtered.filter(paper => 
        paper.research_maturity === filters.maturity
      )
    }
    
    return filtered
  }, [allPapers, filters])

  const paginatedPapers = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    return filteredPapers.slice(startIndex, endIndex)
  }, [filteredPapers, currentPage, itemsPerPage])

  const totalPages = useMemo(() => {
    return Math.ceil(filteredPapers.length / itemsPerPage)
  }, [filteredPapers.length, itemsPerPage])

  const stats = useMemo<AnalyticsStats>(() => {
    const analyzed = allPapers.filter(p => p.analyzed)
    const allFrameworks = new Set(analyzed.flatMap(p => p.frameworks))
    const allApplications = new Set(analyzed.flatMap(p => p.research_applications))
    
    return {
      totalAnalyzed: analyzed.length,
      frameworksDetected: allFrameworks.size,
      totalApplications: allApplications.size
    }
  }, [allPapers])

  const fetchAnalytics = useCallback(async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await metricsAPI.getAnalytics()
      const papers = Array.isArray(response) ? response : (response as { papers?: AnalyticsPaper[] }).papers || []
      setAllPapers(papers)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load analytics data')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAnalytics()
  }, [fetchAnalytics])

  useEffect(() => {
    setCurrentPage(1)
  }, [filters])

  return {
    loading,
    error,
    papers: paginatedPapers,
    totalPapers: filteredPapers.length,
    stats,
    filters,
    setFilters,
    refetch: fetchAnalytics,
    currentPage,
    setCurrentPage,
    totalPages,
    itemsPerPage
  }
}