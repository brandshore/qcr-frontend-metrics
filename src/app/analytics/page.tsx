'use client'

import React from 'react'
import { RefreshCw, AlertCircle } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useAnalyticsQuery } from '@/hooks/use-analytics-query'
import { AnalyticsCard } from '@/components/analytics-card'
import { AnalyticsFilters } from '@/components/analytics-filters'
import { AnalyticsDataCard } from '@/components/analytics-data-card'
import { Pagination } from '@/components/pagination'
import { DashboardFooter } from '@/components/dashboard-footer'

export default function AnalyticsPage() {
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
  } = useAnalyticsQuery()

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
          <p className="text-gray-600">Loading analytics data...</p>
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
                Research Analytics
              </h1>
              <p className="text-lg text-gray-600">
                Deep insights into quantum computing research papers and frameworks
              </p>
            </div>
          </div>
        </header>

        <section className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <AnalyticsCard
              metric={stats.totalAnalyzed}
              label="Research Velocity"
              title="Papers Analyzed"
              narrative="Comprehensive analysis of quantum computing research papers to extract frameworks, applications, and insights."
            />
            <AnalyticsCard
              metric={stats.frameworksDetected}
              label="Ecosystem Diversity"
              title="Frameworks Detected"
              narrative="Quantum computing frameworks identified across research papers, showing ecosystem fragmentation and adoption patterns."
            />
            <AnalyticsCard
              metric={stats.totalApplications}
              label="Application Scope"
              title="Research Applications"
              narrative="Diverse research applications demonstrate the broad potential and growing maturity of quantum computing implementations."
            />
          </div>
        </section>

        <section className="mb-8">
          <AnalyticsFilters
            filters={filters}
            onFilterChange={setFilters}
          />
        </section>

        <section>
          <div className="space-y-6">
            {papers.length === 0 ? (
              <div className="text-center py-16 text-gray-500">
                No papers found matching the selected filters.
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-gray-600">
                    Showing {((currentPage - 1) * 10) + 1}-{Math.min(currentPage * 10, totalPapers)} of {totalPapers} papers
                  </p>
                </div>
                {papers.map((paper) => (
                  <AnalyticsDataCard
                    key={paper.id}
                    paper={paper}
                  />
                ))}
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                  className="mt-8"
                />
              </>
            )}
          </div>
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