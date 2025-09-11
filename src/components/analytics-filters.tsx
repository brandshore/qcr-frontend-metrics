'use client'

import React from 'react'
import { cn } from '@/lib/utils'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { AnalyticsFilters as AnalyticsFiltersType } from '@/hooks/use-analytics'

interface AnalyticsFiltersProps {
  readonly filters: AnalyticsFiltersType
  readonly onFilterChange: (filters: AnalyticsFiltersType) => void
  readonly className?: string
}

export const AnalyticsFilters: React.FC<AnalyticsFiltersProps> = ({
  filters,
  onFilterChange,
  className
}) => {
  const handleChange = (key: keyof AnalyticsFiltersType, value: string) => {
    onFilterChange({
      ...filters,
      [key]: value === 'all' ? '' : value
    })
  }

  return (
    <div className={cn(
      "flex flex-col sm:flex-row flex-wrap gap-3",
      className
    )}>
      <Select
        value={filters.source || 'all'}
        onValueChange={(value) => handleChange('source', value)}
      >
        <SelectTrigger className="w-full sm:w-[180px] bg-white">
          <SelectValue placeholder="Select source" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Sources</SelectItem>
          <SelectItem value="arxiv">ArXiv Papers</SelectItem>
          <SelectItem value="linkedin">LinkedIn Posts</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={filters.framework || 'all'}
        onValueChange={(value) => handleChange('framework', value)}
      >
        <SelectTrigger className="w-full sm:w-[180px] bg-white">
          <SelectValue placeholder="Select framework" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Frameworks</SelectItem>
          <SelectItem value="qiskit">Qiskit Only</SelectItem>
          <SelectItem value="pennylane">PennyLane Only</SelectItem>
          <SelectItem value="cirq">Cirq Only</SelectItem>
          <SelectItem value="other">Other/Unclassified</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={filters.maturity || 'all'}
        onValueChange={(value) => handleChange('maturity', value)}
      >
        <SelectTrigger className="w-full sm:w-[180px] bg-white">
          <SelectValue placeholder="Select maturity" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Maturity Levels</SelectItem>
          <SelectItem value="theoretical">Theoretical</SelectItem>
          <SelectItem value="experimental">Experimental</SelectItem>
          <SelectItem value="applied">Applied</SelectItem>
          <SelectItem value="commercial">Commercial</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}