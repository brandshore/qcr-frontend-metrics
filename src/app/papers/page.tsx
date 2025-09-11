'use client'

import React from 'react'
import { RefreshCw, AlertCircle, FileText, CheckCircle } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { usePapersQuery } from '@/hooks/use-papers-query'
import { PaperCard } from '@/components/paper-card'
import { PapersFilters } from '@/components/papers-filters'
import { Pagination } from '@/components/pagination'
import { DashboardFooter } from '@/components/dashboard-footer'

export default function PapersPage() {
  const {
    loading,
    error,
    papers,
    totalPapers,
    stats,
    filters,
    setFilters,
    refetch,
    currentPage,
    setCurrentPage,
    totalPages
  } = usePapersQuery()

  if (loading) {
    return (
      <div 
        className="fixed inset-0 bg-gray-50 flex items-center justify-center z-50"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.15) 1px, transparent 0)',
          backgroundSize: '20px 20px'
        }}
      >
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-[#FF6B6B]" />
          <p className="text-gray-600">Loading research papers...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div 
        className="fixed inset-0 bg-gray-50 flex items-center justify-center z-50"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.15) 1px, transparent 0)',
          backgroundSize: '20px 20px'
        }}
      >
        <div className="max-w-md w-full mx-4">
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              {error}
              <button 
                onClick={() => refetch()} 
                className="ml-4 px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50"
              >
                Retry
              </button>
            </AlertDescription>
          </Alert>
        </div>
      </div>
    )
  }

  return (
    <div 
      className="min-h-screen bg-gray-50"
      style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.15) 1px, transparent 0)',
        backgroundSize: '20px 20px'
      }}
    >
      <div className="container mx-auto px-6 py-10">
        <header className="mb-12">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-gray-800 mb-2">
                Research Papers
              </h1>
              <p className="text-lg text-gray-600">
                Browse quantum computing research papers from ArXiv and LinkedIn
              </p>
            </div>
          </div>
        </header>

        <section className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center gap-2 mb-1">
                <FileText className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-500">Total Papers</span>
              </div>
              <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-sm text-gray-500">Analyzed</span>
              </div>
              <p className="text-2xl font-bold text-green-600">{stats.analyzed}</p>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-medium text-[#FF6B6B]">ARXIV</span>
              </div>
              <p className="text-2xl font-bold text-gray-800">{stats.arxiv}</p>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-medium text-[#0077b5]">LINKEDIN</span>
              </div>
              <p className="text-2xl font-bold text-gray-800">{stats.linkedin}</p>
            </div>
          </div>

          <PapersFilters
            filters={filters}
            onFilterChange={setFilters}
          />
        </section>

        <section>
          {papers.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              No papers found matching the selected filters.
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-600">
                  Showing {((currentPage - 1) * 12) + 1}-{Math.min(currentPage * 12, totalPapers)} of {totalPapers} papers
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {papers.map((paper) => (
                  <PaperCard
                    key={paper.id}
                    paper={paper}
                  />
                ))}
              </div>

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
                className="mt-8"
              />
            </>
          )}
        </section>
      </div>
      
      <div className="container mx-auto px-6 pb-10">
        <DashboardFooter 
          lastUpdate={new Date().toLocaleString()}
          dataCoverage={95}
        />
      </div>
    </div>
  )
}