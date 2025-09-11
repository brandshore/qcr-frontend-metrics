import { useState, useMemo, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { metricsAPI } from '@/lib/api'
import type { Paper } from '@/types/metrics'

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

export const useAnalyticsQuery = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(10)
  const [filters, setFilters] = useState<AnalyticsFilters>({
    source: '',
    framework: '',
    maturity: ''
  })

  const { data: allPapers = [], isLoading, error, refetch } = useQuery({
    queryKey: ['analytics'],
    queryFn: async () => {
      const response = await metricsAPI.getAnalytics()
      return Array.isArray(response) ? response : response.papers || []
    },
    staleTime: 6 * 60 * 60 * 1000,
    gcTime: 24 * 60 * 60 * 1000
  })

  const filteredPapers = useMemo(() => {
    let filtered = Array.isArray(allPapers) ? [...allPapers].filter(paper => paper.analyzed) : []
    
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
    const analyzed = Array.isArray(allPapers) ? allPapers.filter((p: Paper) => p.analyzed) : []
    const allFrameworks = new Set(analyzed.flatMap((p: Paper) => p.frameworks))
    const allApplications = new Set(analyzed.flatMap((p: Paper) => p.research_applications))
    
    return {
      totalAnalyzed: analyzed.length,
      frameworksDetected: allFrameworks.size,
      totalApplications: allApplications.size
    }
  }, [allPapers])

  useEffect(() => {
    setCurrentPage(1)
  }, [filters])

  return {
    loading: isLoading,
    error: error ? (error instanceof Error ? error.message : 'Failed to load analytics data') : null,
    papers: paginatedPapers,
    totalPapers: filteredPapers.length,
    stats,
    filters,
    setFilters,
    refetch,
    currentPage,
    setCurrentPage,
    totalPages,
    itemsPerPage,
    isDataCached: !isLoading && Array.isArray(allPapers) && allPapers.length > 0
  }
}