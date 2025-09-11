'use client'

import React, { useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface MaturityStage {
  readonly id: string
  readonly name: string
  readonly count: number
  readonly percentage: number
  readonly description: string
}

interface ResearchMaturityPipelineProps {
  readonly data: Record<string, number>
  readonly className?: string
}

export const ResearchMaturityPipeline: React.FC<ResearchMaturityPipelineProps> = ({ 
  data, 
  className 
}) => {
  const stages = useMemo<readonly MaturityStage[]>(() => {
    const total = Object.values(data).reduce((sum, count) => sum + count, 0)
    
    const stageDefinitions: readonly MaturityStage[] = [
      {
        id: 'theoretical',
        name: 'Theoretical',
        count: data.theoretical || 0,
        percentage: 0,
        description: 'Foundational research'
      },
      {
        id: 'experimental',
        name: 'Experimental',
        count: data.experimental || 0,
        percentage: 0,
        description: 'Laboratory validation'
      },
      {
        id: 'simulation',
        name: 'Simulation',
        count: data.simulation || 0,
        percentage: 0,
        description: 'Computational modeling'
      },
      {
        id: 'proof-of-concept',
        name: 'Proof-of-Concept',
        count: data['proof-of-concept'] || 0,
        percentage: 0,
        description: 'Practical demonstration'
      }
    ]

    return stageDefinitions.map(stage => ({
      ...stage,
      percentage: total > 0 ? Math.round((stage.count / total) * 100) : 0
    }))
  }, [data])

  const pipelineInsight = useMemo(() => {
    const proofOfConceptStage = stages.find(stage => stage.id === 'proof-of-concept')
    const advancedPercentage = proofOfConceptStage ? proofOfConceptStage.percentage : 0
    
    return `Only ${advancedPercentage}% of research has reached proof-of-concept stage. Early-stage investment opportunities dominate.`
  }, [stages])

  return (
    <section className={cn("w-full", className)}>
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <CardTitle className="text-xl font-bold text-gray-900">
                Research Maturity Pipeline
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Distribution of research across development stages - critical for understanding time to market
              </p>
            </div>
            <Badge variant="outline" className="text-xs">
              Pipeline Analysis
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 md:gap-2">
            {stages.map((stage, index) => {
              return (
                <React.Fragment key={stage.id}>
                  <div className={cn(
                    "flex-1 p-4 md:p-3 text-center rounded border relative",
                    stage.id === 'theoretical' && "bg-red-50 border-red-300",
                    stage.id === 'experimental' && "bg-red-100 border-red-300", 
                    stage.id === 'simulation' && "bg-red-200 border-red-400",
                    stage.id === 'proof-of-concept' && "bg-red-300 border-red-500"
                  )}>
                    <div className="flex md:flex-col items-center md:items-center justify-between md:justify-center gap-3 md:gap-0">
                      <div className="text-2xl font-bold text-gray-800 md:mb-1">
                        {stage.count.toLocaleString()}
                      </div>
                      <div className="text-sm md:text-xs text-gray-600 uppercase tracking-wide font-medium">
                        {stage.name}
                      </div>
                    </div>
                  </div>

                  {index < stages.length - 1 && (
                    <div className="text-gray-400 text-xl self-center md:self-auto rotate-90 md:rotate-0">
                      →
                    </div>
                  )}
                </React.Fragment>
              )
            })}
          </div>

          <div className="bg-gradient-to-r from-slate-50 to-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-slate-600 rounded-full" />
                <span className="text-sm font-semibold text-slate-900">Investment Implication</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {pipelineInsight}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}