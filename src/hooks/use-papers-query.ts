import { useState, useMemo, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { metricsAPI } from '@/lib/api'

export interface PapersFilters {
  readonly source: string
  readonly framework: string
  readonly maturity: string
}

export interface Paper {
  readonly id: string
  readonly title: string
  readonly authors: readonly string[]
  readonly published: string
  readonly analyzed: boolean
  readonly frameworks: readonly string[]
  readonly research_applications?: readonly string[]
  readonly research_maturity?: string | null
  readonly quantum_advantage?: string | null
  readonly algorithm_type?: string | null
  readonly engagement?: {
    readonly likes?: number
    readonly comments?: number
  }
  readonly source: 'arxiv' | 'linkedin'
  readonly arxiv_id?: string
  readonly linkedin_url?: string
  readonly url?: string
}

export const usePapersQuery = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(12)
  const [filters, setFilters] = useState<PapersFilters>({
    source: '',
    framework: '',
    maturity: ''
  })

  const { data: allPapers = [], isLoading, error, refetch } = useQuery({
    queryKey: ['papers', filters.framework],
    queryFn: async () => {
      const papers = await metricsAPI.getPapers(filters.framework || undefined, 1000)
      return Array.isArray(papers) ? papers : []
    },
    staleTime: 6 * 60 * 60 * 1000,
    gcTime: 24 * 60 * 60 * 1000
  })

  const filteredPapers = useMemo(() => {
    const papersArray = Array.isArray(allPapers) ? allPapers : []
    let filtered = [...papersArray]
    
    if (filters.source) {
      filtered = filtered.filter(paper => paper.source === filters.source)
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

  const stats = useMemo(() => {
    const papersArray = Array.isArray(allPapers) ? allPapers : []
    return {
      total: papersArray.length,
      analyzed: papersArray.filter(p => p.analyzed).length,
      arxiv: papersArray.filter(p => p.source === 'arxiv').length,
      linkedin: papersArray.filter(p => p.source === 'linkedin').length
    }
  }, [allPapers])

  useEffect(() => {
    setCurrentPage(1)
  }, [filters])

  return {
    loading: isLoading,
    error: error ? (error instanceof Error ? error.message : 'Failed to load papers') : null,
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
    isDataCached: !isLoading && allPapers.length > 0
  }
}