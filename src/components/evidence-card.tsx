import React, { useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { TrendingUp, TrendingDown, Minus, ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { EvidenceCard as EvidenceCardType, EvidenceMetric } from '@/types/metrics'

interface EvidenceCardProps {
  readonly card: EvidenceCardType
  readonly className?: string
}

interface MetricItemProps {
  readonly metric: EvidenceMetric
}

const getTrendIcon = (trend?: 'up' | 'down' | 'stable') => {
  switch (trend) {
    case 'up':
      return <TrendingUp className="h-4 w-4 text-green-600" />
    case 'down':
      return <TrendingDown className="h-4 w-4 text-red-600" />
    case 'stable':
      return <Minus className="h-4 w-4 text-yellow-600" />
    default:
      return null
  }
}

const getCategoryColor = (category: EvidenceMetric['category']) => {
  switch (category) {
    case 'publications':
      return 'bg-[#DCEAF5] text-[#3A7FB1] border-[#93C5EA]'
    case 'engagement':
      return 'bg-[#DFF1EC] text-[#209865] border-[#9DE0C5]'
    case 'impact':
      return 'bg-[#EFDEF8] text-[#7C3C9E] border-[#DA97F3]'
    case 'growth':
      return 'bg-[#F3E8DF] text-[#936031] border-[#ECBE94]'
    default:
      return 'bg-muted text-muted-foreground border-border'
  }
}

const getSourceBadgeColor = (source: EvidenceCardType['source']) => {
  switch (source) {
    case 'arxiv':
      return 'bg-[#F7E4E6] text-[#E55454] border-[#FBACAD]'
    case 'linkedin':
      return 'bg-[#DCEAF5] text-[#3A7FB1] border-[#93C5EA]'
    case 'combined':
      return 'bg-[#EFDEF8] text-[#7C3C9E] border-[#DA97F3]'
    default:
      return 'bg-muted text-muted-foreground border-border'
  }
}

const MetricItem: React.FC<MetricItemProps> = ({ metric }) => {
  const displayValue = useMemo(() => {
    if (typeof metric.value === 'number') {
      return metric.value.toLocaleString()
    }
    return metric.value
  }, [metric.value])

  return (
    <div className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-lg border-[#DADADA]">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="font-medium text-sm text-[#52445C] truncate">
            {metric.title}
          </h4>
          {getTrendIcon(metric.trend)}
        </div>
        <p className="text-xs text-[#757575] mb-2">
          {metric.description}
        </p>
        <Badge 
          variant="outline" 
          className={cn("text-xs", getCategoryColor(metric.category))}
        >
          {metric.category}
        </Badge>
      </div>
      
      <div className="text-right ml-4">
        <div className="flex items-center gap-1">
          <span className="text-lg font-bold text-[#52445C]">
            {displayValue}
          </span>
          {metric.percentage && (
            <div className="flex items-center text-[#209865]">
              <ArrowUpRight className="h-3 w-3" />
              <span className="text-xs font-medium">
                {metric.percentage}%
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export const EvidenceCard: React.FC<EvidenceCardProps> = ({ 
  card, 
  className 
}) => {
  const cardTitle = useMemo(() => {
    switch (card.id) {
      case 'publication-growth':
        return 'Research Publication Analysis'
      case 'framework-diversity':
        return 'Technology Framework Landscape'
      case 'professional-engagement':
        return 'Professional Network Insights'
      default:
        return 'Research Evidence'
    }
  }, [card.id])

  return (
    <Card className={cn("h-full border-l-4", {
      'border-l-[#FF4A4F]': card.source === 'arxiv',
      'border-l-[#4BA0DE]': card.source === 'linkedin', 
      'border-l-[#C651EF]': card.source === 'combined'
    }, className)}>
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between gap-4">
          <CardTitle className="text-lg font-semibold text-[#52445C] leading-tight">
            {cardTitle}
          </CardTitle>
          <Badge 
            variant="outline" 
            className={cn("shrink-0 capitalize", getSourceBadgeColor(card.source))}
          >
            {card.source}
          </Badge>
        </div>
        
        <div className="mt-3">
          <p className="text-sm text-[#413D43] leading-relaxed">
            {card.narrative}
          </p>
        </div>
        
        {card.dateRange && (
          <p className="text-xs text-[#757575] mt-2">
            {card.dateRange}
          </p>
        )}
      </CardHeader>
      
      {card.metrics && card.metrics.length > 0 && (
        <CardContent className="pt-0">
          <div className="space-y-3">
            {card.metrics.map((metric) => (
              <MetricItem key={metric.id} metric={metric} />
            ))}
          </div>
        </CardContent>
      )}
    </Card>
  )
}