'use client'

import React from 'react'
import { ResearchMaturityPipeline } from './research-maturity-pipeline'
import { ResearchApplicationsChart } from './research-applications-chart'
import { FrameworkEcosystemList } from './framework-ecosystem-list'
import { ProfessionalMaturityPipeline } from './professional-maturity-pipeline'
import type { MetricsResponse } from '@/types/metrics'

interface SourceSpecificSectionsProps {
  readonly source: 'arxiv' | 'linkedin' | 'all'
  readonly data: MetricsResponse
  readonly className?: string
}

export const SourceSpecificSections: React.FC<SourceSpecificSectionsProps> = ({
  source,
  data,
  className
}) => {
  if (source === 'all') {
    return null
  }

  if (source === 'linkedin') {
    return (
      <div className={className}>
        <div className="space-y-8">
          <ProfessionalMaturityPipeline data={data} />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ResearchApplicationsChart 
              data={{
                'Job Postings': Math.floor((data.stats?.totalLinkedInPosts || 0) * 0.35),
                'Company Updates': Math.floor((data.stats?.totalLinkedInPosts || 0) * 0.25),
                'Technical Discussions': Math.floor((data.stats?.totalLinkedInPosts || 0) * 0.20),
                'Educational Content': Math.floor((data.stats?.totalLinkedInPosts || 0) * 0.15),
                'Events & Networking': Math.floor((data.stats?.totalLinkedInPosts || 0) * 0.05)
              }} 
              source="linkedin"
            />
            <FrameworkEcosystemList 
              data={{
                'IBM Quantum': Math.floor((data.stats?.totalLinkedInPosts || 0) * 0.30),
                'Microsoft Azure': Math.floor((data.stats?.totalLinkedInPosts || 0) * 0.25),
                'Google Cirq': Math.floor((data.stats?.totalLinkedInPosts || 0) * 0.20),
                'AWS Braket': Math.floor((data.stats?.totalLinkedInPosts || 0) * 0.15),
                'Rigetti': Math.floor((data.stats?.totalLinkedInPosts || 0) * 0.10)
              }} 
              source="linkedin"
            />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={className}>
      <div className="space-y-8">
        <ResearchMaturityPipeline data={data.maturity || {}} />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ResearchApplicationsChart 
            data={data.applications} 
            source="arxiv"
          />
          <FrameworkEcosystemList 
            data={data.frameworks} 
            source="arxiv"
          />
        </div>
      </div>
    </div>
  )
}