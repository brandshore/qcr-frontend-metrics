import React from 'react'
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartWrapper } from './chart-wrapper'

interface PublicationTrendChartProps {
  readonly data: {
    readonly dates: readonly string[]
    readonly counts: readonly number[]
  }
  readonly className?: string
}

export const PublicationTrendChart: React.FC<PublicationTrendChartProps> = ({ data, className }) => {
  const chartData = data.dates.map((date, index) => ({
    date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    count: data.counts[index] || 0
  }))

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Publication Trend (Last 30 Days)</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartWrapper>
          <ResponsiveContainer width="100%" height={320}>
          <AreaChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12 }}
              tickLine={false}
            />
            <YAxis tick={{ fontSize: 12 }} tickLine={false} />
            <Tooltip 
              formatter={(value) => [value, 'Papers Published']}
              labelStyle={{ color: '#333' }}
            />
            <Area
              type="monotone"
              dataKey="count"
              stroke="#FF6B6B"
              strokeWidth={2}
              fill="rgba(255, 107, 107, 0.1)"
            />
            <Line 
              type="monotone" 
              dataKey="count" 
              stroke="#FF6B6B" 
              strokeWidth={2}
              dot={{ r: 4, fill: '#FF6B6B' }}
              activeDot={{ r: 6, fill: '#FF5252' }}
            />
          </AreaChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </CardContent>
    </Card>
  )
}