'use client'

import React from 'react'
import { cn } from '@/lib/utils'
import type { AnalyticsPaper } from '@/hooks/use-analytics'

interface AnalyticsDataCardProps {
  readonly paper: AnalyticsPaper
  readonly className?: string
}

export const AnalyticsDataCard: React.FC<AnalyticsDataCardProps> = ({
  paper,
  className
}) => {
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
      })
    } catch {
      return dateString
    }
  }

  const getMaturityColor = (maturity: string) => {
    switch (maturity) {
      case 'theoretical': return 'bg-blue-100 text-blue-700'
      case 'experimental': return 'bg-yellow-100 text-yellow-700'
      case 'applied': return 'bg-green-100 text-green-700'
      case 'commercial': return 'bg-purple-100 text-purple-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getAdvantageColor = (advantage: string) => {
    switch (advantage) {
      case 'demonstrated-advantage': return 'bg-green-100 text-green-700'
      case 'potential-advantage': return 'bg-yellow-100 text-yellow-700'
      case 'no-advantage': return 'bg-gray-100 text-gray-700'
      case 'unclear': return 'bg-orange-100 text-orange-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const formatAdvantage = (advantage: string) => {
    return advantage.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
  }

  const formatTechnology = (tech: string) => {
    return tech.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
  }

  return (
    <div className={cn(
      "bg-white rounded-xl border border-gray-200 p-6",
      className
    )}>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {paper.title}
        </h3>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <span>{paper.authors.join(', ')}</span>
          <span>•</span>
          <span>{formatDate(paper.published)}</span>
          {paper.arxiv_id && (
            <>
              <span>•</span>
              <span className="text-[#FF6B6B]">{paper.arxiv_id}</span>
            </>
          )}
        </div>
      </div>

      {paper.summary && (
        <div className="mb-4 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-700 leading-relaxed">
            {paper.summary}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <span className="text-xs text-gray-500 uppercase tracking-wide block mb-2">Frameworks</span>
          {paper.frameworks.length > 0 ? (
            <div className="space-y-1">
              {paper.frameworks.map((framework) => (
                <span
                  key={framework}
                  className="block px-3 py-1 bg-[#FF6B6B]/10 text-[#FF6B6B] rounded text-sm font-medium"
                >
                  {framework}
                </span>
              ))}
            </div>
          ) : (
            <span className="text-sm text-gray-400">None detected</span>
          )}
        </div>

        <div>
          <span className="text-xs text-gray-500 uppercase tracking-wide block mb-2">Applications</span>
          {paper.research_applications.length > 0 ? (
            <div className="space-y-1">
              {paper.research_applications.map((app) => (
                <span
                  key={app}
                  className="block px-3 py-1 bg-blue-50 text-blue-700 rounded text-sm"
                >
                  {app}
                </span>
              ))}
            </div>
          ) : (
            <span className="text-sm text-gray-400">Not specified</span>
          )}
        </div>

        <div>
          <span className="text-xs text-gray-500 uppercase tracking-wide block mb-2">Technical Details</span>
          <div className="space-y-1">
            {paper.research_maturity && (
              <span className={cn(
                "block px-3 py-1 rounded text-sm font-medium",
                getMaturityColor(paper.research_maturity)
              )}>
                {paper.research_maturity.charAt(0).toUpperCase() + paper.research_maturity.slice(1)}
              </span>
            )}
            {paper.algorithm_type && (
              <span className="block px-3 py-1 bg-indigo-50 text-indigo-700 rounded text-sm">
                {formatTechnology(paper.algorithm_type)}
              </span>
            )}
            {paper.qubit_technology && (
              <span className="block px-3 py-1 bg-purple-50 text-purple-700 rounded text-sm">
                {formatTechnology(paper.qubit_technology)}
              </span>
            )}
          </div>
        </div>

        <div>
          <span className="text-xs text-gray-500 uppercase tracking-wide block mb-2">Quantum Advantage</span>
          {paper.quantum_advantage ? (
            <span className={cn(
              "block px-3 py-1 rounded text-sm font-medium",
              getAdvantageColor(paper.quantum_advantage)
            )}>
              {formatAdvantage(paper.quantum_advantage)}
            </span>
          ) : (
            <span className="text-sm text-gray-400">Not assessed</span>
          )}
          {paper.hardware_platforms && paper.hardware_platforms.length > 0 && (
            <div className="mt-2">
              <span className="text-xs text-gray-500">Platforms:</span>
              <div className="space-y-1 mt-1">
                {paper.hardware_platforms.map((platform) => (
                  <span
                    key={platform}
                    className="block px-3 py-1 bg-gray-100 text-gray-700 rounded text-sm"
                  >
                    {platform}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
        <span className={cn(
          "text-xs font-medium",
          paper.source === 'arxiv' ? 'text-[#FF6B6B]' : 'text-[#0077b5]'
        )}>
          {paper.source === 'arxiv' ? 'ArXiv' : 'LinkedIn'}
        </span>
        {paper.url && (
          <a 
            href={paper.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs text-blue-600 hover:text-blue-700 underline"
          >
            View Paper →
          </a>
        )}
      </div>
    </div>
  )
}