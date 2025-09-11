import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartWrapper } from './chart-wrapper'

interface FrameworkChartProps {
  readonly data: Record<string, number>
  readonly className?: string
}

export const FrameworkChart: React.FC<FrameworkChartProps> = ({ data, className }) => {
  const chartData = Object.entries(data)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 10)
    .map(([name, count]) => ({ name, count }))

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Framework Popularity</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartWrapper>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="name" 
                tick={{ fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip 
                formatter={(value) => [value, 'Papers']}
                labelStyle={{ color: '#333' }}
              />
              <Bar 
                dataKey="count" 
                fill="#FF6B6B" 
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </CardContent>
    </Card>
  )
}