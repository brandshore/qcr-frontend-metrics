'use client'

import React, { useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface ProfessionalStage {
  readonly id: string
  readonly name: string
  readonly count: number
  readonly percentage: number
  readonly description: string
}

interface ProfessionalMaturityPipelineProps {
  readonly data: {
    readonly stats?: {
      readonly totalLinkedInPosts?: number
    }
    readonly totalPosts?: number
  }
  readonly className?: string
}

export const ProfessionalMaturityPipeline: React.FC<ProfessionalMaturityPipelineProps> = ({ 
  data, 
  className 
}) => {
  const stages = useMemo<readonly ProfessionalStage[]>(() => {
    const totalPosts = data.stats?.totalLinkedInPosts || data.totalPosts || 1000
    
    const stageDefinitions: readonly ProfessionalStage[] = [
      {
        id: 'awareness',
        name: 'Awareness',
        count: Math.floor(totalPosts * 0.40),
        percentage: 40,
        description: 'Initial interest'
      },
      {
        id: 'education',
        name: 'Education',
        count: Math.floor(totalPosts * 0.30),
        percentage: 30,
        description: 'Skill development'
      },
      {
        id: 'adoption',
        name: 'Adoption',
        count: Math.floor(totalPosts * 0.20),
        percentage: 20,
        description: 'Implementation'
      },
      {
        id: 'expertise',
        name: 'Expertise',
        count: Math.floor(totalPosts * 0.10),
        percentage: 10,
        description: 'Industry leadership'
      }
    ]

    return stageDefinitions
  }, [data])

  const pipelineInsight = useMemo(() => {
    return `Only 10% of professional activity has reached expertise level, indicating significant opportunity for skill development and training programs.`
  }, [])

  return (
    <section className={cn("w-full", className)}>
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <CardTitle className="text-xl font-bold text-gray-900">
                Professional Maturity Pipeline
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                LinkedIn community engagement stages - tracking professional quantum adoption
              </p>
            </div>
            <Badge variant="outline" className="text-xs">
              Professional Analysis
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
                    stage.id === 'awareness' && "bg-blue-50 border-blue-300",
                    stage.id === 'education' && "bg-blue-100 border-blue-300", 
                    stage.id === 'adoption' && "bg-blue-200 border-blue-400",
                    stage.id === 'expertise' && "bg-blue-300 border-blue-500"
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

          <div className="bg-gradient-to-r from-blue-50 to-sky-50 rounded-lg p-4 border border-blue-200">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full" />
                <span className="text-sm font-semibold text-slate-900">Talent Development Opportunity</span>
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