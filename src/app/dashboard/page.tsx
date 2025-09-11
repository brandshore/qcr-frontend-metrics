'use client'

import React from 'react'
import { RefreshCw, AlertCircle } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useDashboardQuery } from '@/hooks/use-dashboard-query'
import { SimpleEvidenceCard } from '@/components/simple-evidence-card'
import { SourceSwitcher } from '@/components/source-switcher'
import { PublicationGrowthSection } from '@/components/sections/publication-growth-section'
import { ProfessionalActivityTrends } from '@/components/sections/professional-activity-trends'
import { SourceSpecificSections } from '@/components/sections/source-specific-sections'
import { DashboardFooter } from '@/components/dashboard-footer'

export default function DashboardPage() {
  const {
    loading,
    error,
    filteredEvidenceCards,
    metricsData,
    selectedSource,
    setSelectedSource,
    refetch,
  } = useDashboardQuery()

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
          <p className="text-gray-600">Loading quantum research analytics...</p>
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
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="flex-1">
              <h1 className="text-3xl font-semibold text-gray-800 mb-2">
                Quantum Computing Research Metrics
              </h1>
              <p className="text-lg text-gray-600">
                {selectedSource === 'arxiv' 
                  ? 'Real-time insights into quantum computing research papers from ArXiv'
                  : 'Professional quantum computing discussions and trends from LinkedIn'
                }
              </p>
            </div>
            <SourceSwitcher
              selectedSource={selectedSource as 'arxiv' | 'linkedin'}
              onSourceChange={(source) => setSelectedSource(source === 'arxiv' ? 'arxiv' : 'linkedin')}
              className="mt-2"
            />
          </div>
        </header>

        {filteredEvidenceCards.length > 0 && (
          <section className="mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredEvidenceCards.map((card) => (
                <SimpleEvidenceCard
                  key={card.id}
                  card={card}
                />
              ))}
            </div>
          </section>
        )}

        {metricsData && selectedSource !== 'all' && (
          <>
            <section className="mb-12">
              {selectedSource === 'arxiv' ? (
                <PublicationGrowthSection 
                  data={metricsData} 
                  className="publication-growth-trajectory"
                />
              ) : (
                <ProfessionalActivityTrends
                  data={metricsData}
                  className="professional-activity-trends"
                />
              )}
            </section>

            <section className="mb-12">
              <SourceSpecificSections
                source={selectedSource}
                data={metricsData}
                className="analysis-sections"
              />
            </section>
          </>
        )}

      </div>
      
      <div className="container mx-auto px-6 pb-10">
        <DashboardFooter 
          lastUpdate={metricsData?.stats?.lastUpdate || undefined}
          dataCoverage={95}
        />
      </div>
    </div>
  )
}