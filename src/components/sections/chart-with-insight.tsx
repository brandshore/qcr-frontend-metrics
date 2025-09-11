'use client'

import React, { useMemo } from 'react'
import { BarChart3, Info, ExternalLink } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface ChartInsightData {
  readonly narrative: string
  readonly methodology: string
  readonly implications: string
  readonly confidence: 'high' | 'medium' | 'low'
  readonly sampleSize?: number
}

interface ChartWithInsightProps {
  readonly title: string
  readonly subtitle?: string
  readonly insight: ChartInsightData
  readonly children: React.ReactNode
  readonly className?: string
  readonly variant?: 'default' | 'academic' | 'commercial'
}

export const ChartWithInsight: React.FC<ChartWithInsightProps> = ({
  title,
  subtitle,
  insight,
  children,
  className,
  variant = 'default'
}) => {
  const confidenceConfig = useMemo(() => {
    const configs = {
      high: {
        color: 'bg-green-50 text-green-700 border-green-200',
        label: 'High Confidence',
        description: 'Statistically significant with robust sample size'
      },
      medium: {
        color: 'bg-yellow-50 text-yellow-700 border-yellow-200', 
        label: 'Medium Confidence',
        description: 'Moderate statistical significance'
      },
      low: {
        color: 'bg-orange-50 text-orange-700 border-orange-200',
        label: 'Low Confidence', 
        description: 'Limited sample size or emerging trend'
      }
    }
    return configs[insight.confidence]
  }, [insight.confidence])

  const variantStyles = useMemo(() => {
    const variants = {
      default: {
        headerBg: 'bg-white',
        insightBg: 'bg-gray-50',
        accentColor: 'text-gray-700'
      },
      academic: {
        headerBg: 'bg-blue-50',
        insightBg: 'bg-blue-50',
        accentColor: 'text-blue-700'
      },
      commercial: {
        headerBg: 'bg-emerald-50',
        insightBg: 'bg-emerald-50', 
        accentColor: 'text-emerald-700'
      }
    }
    return variants[variant]
  }, [variant])

  return (
    <Card className={cn("border-0 shadow-sm", className)}>
      <CardHeader className={cn("space-y-4", variantStyles.headerBg)}>
        <div className="flex items-start justify-between">
          <div className="space-y-1 flex-1">
            <CardTitle className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-gray-600" />
              {title}
            </CardTitle>
            {subtitle && (
              <p className="text-sm text-muted-foreground">
                {subtitle}
              </p>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <Badge 
              variant="outline" 
              className={cn("text-xs", confidenceConfig.color)}
            >
              {confidenceConfig.label}
            </Badge>
            {insight.sampleSize && (
              <Badge variant="secondary" className="text-xs">
                n = {insight.sampleSize.toLocaleString()}
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="w-full">
          {children}
        </div>

        <div className={cn(
          "rounded-lg border p-4 space-y-4",
          variantStyles.insightBg
        )}>
          <div className="flex items-center gap-2">
            <Info className="h-4 w-4 text-gray-600" />
            <span className="text-sm font-semibold text-gray-900">
              Research Insight
            </span>
          </div>

          <div className="space-y-3">
            <div className="space-y-2">
              <div className="text-sm font-medium text-gray-800">
                Key Finding
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                {insight.narrative}
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-sm font-medium text-gray-800">
                Methodology
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {insight.methodology}
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-sm font-medium text-gray-800">
                Strategic Implications
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                {insight.implications}
              </p>
            </div>

            <div className={cn(
              "mt-3 p-3 rounded border text-xs",
              confidenceConfig.color
            )}>
              <div className="flex items-center gap-2">
                <div className="font-medium">Confidence Assessment</div>
                <ExternalLink className="h-3 w-3" />
              </div>
              <div className="mt-1">
                {confidenceConfig.description}
                {insight.sampleSize && (
                  <> • Sample size: {insight.sampleSize.toLocaleString()} papers</>
                )}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}