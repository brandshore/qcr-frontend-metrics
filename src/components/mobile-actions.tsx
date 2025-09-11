'use client'

import React from 'react'
import { MessageSquare, RefreshCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface MobileActionsProps {
  readonly onQueryData?: () => void
  readonly onReanalyze?: () => void
  readonly className?: string
}

export const MobileActions: React.FC<MobileActionsProps> = ({
  onQueryData,
  onReanalyze,
  className
}) => {
  return (
    <div className={cn(
      "fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 sm:hidden",
      "flex gap-3 shadow-lg",
      className
    )}>
      <Button
        onClick={onQueryData}
        variant="outline"
        className="flex-1 gap-2"
        size="lg"
      >
        <MessageSquare className="h-4 w-4" />
        Query Data
      </Button>
      
      <Button
        onClick={onReanalyze}
        variant="default"
        className="flex-1 gap-2 bg-red-500 hover:bg-red-600 text-white"
        size="lg"
      >
        <RefreshCcw className="h-4 w-4" />
        Reanalyze Papers
      </Button>
    </div>
  )
}