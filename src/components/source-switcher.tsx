'use client'

import React from 'react'
import { cn } from '@/lib/utils'

interface SourceSwitcherProps {
  readonly selectedSource: 'arxiv' | 'linkedin'
  readonly onSourceChange: (source: 'arxiv' | 'linkedin') => void
  readonly className?: string
}

export const SourceSwitcher: React.FC<SourceSwitcherProps> = ({
  selectedSource,
  onSourceChange,
  className
}) => {
  return (
    <div className={cn("flex gap-2", className)}>
      <button
        onClick={() => onSourceChange('arxiv')}
        className={cn(
          "px-5 py-3 rounded-lg font-medium text-sm transition-all min-w-[140px] text-center cursor-pointer",
          "border-2",
          selectedSource === 'arxiv' 
            ? "bg-[#FF6B6B] border-[#FF6B6B] text-white" 
            : "bg-white border-gray-200 text-gray-600 hover:border-[#FF6B6B] hover:text-[#FF6B6B] hover:bg-[#fff5f5]"
        )}
      >
        ArXiv Research
      </button>
      
      <button
        onClick={() => onSourceChange('linkedin')}
        className={cn(
          "px-5 py-3 rounded-lg font-medium text-sm transition-all min-w-[140px] text-center cursor-pointer",
          "border-2",
          selectedSource === 'linkedin' 
            ? "bg-[#0077b5] border-[#0077b5] text-white" 
            : "bg-white border-gray-200 text-gray-600 hover:border-[#0077b5] hover:text-[#0077b5] hover:bg-[#f0f8ff]"
        )}
      >
        LinkedIn
      </button>
    </div>
  )
}