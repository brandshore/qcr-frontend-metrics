'use client'

import React from 'react'
import { cn } from '@/lib/utils'
import { ThumbsUp, MessageCircle, ExternalLink } from 'lucide-react'
import type { Paper } from '@/hooks/use-papers-query'

interface PaperCardProps {
  readonly paper: Paper
  readonly className?: string
}

export const PaperCard: React.FC<PaperCardProps> = ({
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

  return (
    <div className={cn(
      "bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow",
      className
    )}>
      <div className="space-y-3">
        <h3 className="font-semibold text-gray-900 line-clamp-2">
          {paper.title}
        </h3>
        
        <p className="text-sm text-gray-600 line-clamp-1">
          By: {paper.authors.join(', ') || 'Unknown'}
        </p>

        <div className="flex flex-wrap gap-2 text-xs text-gray-500">
          <span>Published: {formatDate(paper.published)}</span>
          <span>•</span>
          <span className={paper.analyzed ? 'text-green-600' : 'text-gray-400'}>
            {paper.analyzed ? '✓ Analyzed' : 'Not Analyzed'}
          </span>
        </div>

        {paper.research_maturity && (
          <div>
            <span className={cn(
              "inline-block px-2 py-1 rounded-full text-xs font-medium",
              getMaturityColor(paper.research_maturity)
            )}>
              {paper.research_maturity.charAt(0).toUpperCase() + paper.research_maturity.slice(1)}
            </span>
          </div>
        )}

        {paper.frameworks.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {paper.frameworks.map((framework) => (
              <span
                key={framework}
                className="px-2 py-1 bg-[#FF6B6B]/10 text-[#FF6B6B] rounded text-xs font-medium"
              >
                {framework}
              </span>
            ))}
          </div>
        )}

        {paper.engagement && paper.engagement.likes && (
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <ThumbsUp className="h-3 w-3" />
              {paper.engagement.likes}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle className="h-3 w-3" />
              {paper.engagement.comments || 0}
            </span>
          </div>
        )}

        <div className="pt-3 border-t border-gray-100">
          {paper.arxiv_id && (
            <a 
              href={`https://arxiv.org/abs/${paper.arxiv_id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-[#FF6B6B] hover:text-[#FF5555] transition-colors"
            >
              View on ArXiv
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
          {paper.linkedin_url && (
            <a 
              href={paper.linkedin_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-[#0077b5] hover:text-[#0066a0] transition-colors"
            >
              View on LinkedIn
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}