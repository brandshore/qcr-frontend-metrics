'use client'

import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { EvidenceCard } from '@/types/metrics'

interface SimpleEvidenceCardProps {
  readonly card: EvidenceCard
  readonly className?: string
}

export const SimpleEvidenceCard: React.FC<SimpleEvidenceCardProps> = ({ 
  card, 
  className 
}) => {
  return (
    <Card className={cn(
      "border-0 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1",
      className
    )}>
      <CardContent className="p-6">
        <div className={cn(
          "text-4xl font-bold mb-2",
          card.source === 'arxiv' ? "text-[#FF6B6B]" : "text-[#0077b5]"
        )}>
          {card.metric}
        </div>
        
        <div className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-3">
          {card.label}
        </div>
        
        <h3 className="text-base font-semibold text-gray-900 mb-3">
          {card.title}
        </h3>
        
        <p className="text-sm text-gray-600 leading-relaxed">
          {card.narrative}
        </p>
      </CardContent>
    </Card>
  )
}