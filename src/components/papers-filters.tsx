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
import type { PapersFilters as PapersFiltersType } from '@/hooks/use-papers-query'

interface PapersFiltersProps {
  readonly filters: PapersFiltersType
  readonly onFilterChange: (filters: PapersFiltersType) => void
  readonly className?: string
}

export const PapersFilters: React.FC<PapersFiltersProps> = ({
  filters,
  onFilterChange,
  className
}) => {
  const handleChange = (key: keyof PapersFiltersType, value: string) => {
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
          <SelectItem value="qiskit">Qiskit</SelectItem>
          <SelectItem value="pennylane">PennyLane</SelectItem>
          <SelectItem value="cirq">Cirq</SelectItem>
          <SelectItem value="other">Other</SelectItem>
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