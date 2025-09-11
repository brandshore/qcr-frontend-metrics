import React, { useState, useEffect } from 'react'

interface ChartWrapperProps {
  readonly children: React.ReactNode
  readonly fallback?: React.ReactNode
}

export const ChartWrapper: React.FC<ChartWrapperProps> = ({ 
  children, 
  fallback = <div className="h-80 bg-gray-100 animate-pulse rounded" />
}) => {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <>{fallback}</>
  }

  return <>{children}</>
}