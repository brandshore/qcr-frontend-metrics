import React from 'react'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FileText, Users, BarChart3 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DashboardTabsProps {
  readonly selectedSource: 'arxiv' | 'linkedin' | 'all'
  readonly onSourceChange: (source: 'arxiv' | 'linkedin' | 'all') => void
  readonly className?: string
}

export const DashboardTabs: React.FC<DashboardTabsProps> = ({
  selectedSource,
  onSourceChange,
  className
}) => {
  return (
    <Tabs 
      value={selectedSource} 
      onValueChange={onSourceChange as (value: string) => void}
      className={cn("w-full", className)}
    >
      <TabsList className="grid w-full grid-cols-3 bg-gray-100">
        <TabsTrigger 
          value="all" 
          className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:text-gray-900"
        >
          <BarChart3 className="h-4 w-4" />
          All Sources
        </TabsTrigger>
        
        <TabsTrigger 
          value="arxiv" 
          className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:text-gray-900"
        >
          <FileText className="h-4 w-4" />
          ArXiv Research
        </TabsTrigger>
        
        <TabsTrigger 
          value="linkedin" 
          className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:text-gray-900"
        >
          <Users className="h-4 w-4" />
          LinkedIn Professional
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}