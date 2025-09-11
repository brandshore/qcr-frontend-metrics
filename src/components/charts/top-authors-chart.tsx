import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartWrapper } from './chart-wrapper'

interface TopAuthorsChartProps {
  readonly data: {
    readonly names: readonly string[]
    readonly counts: readonly number[]
  }
  readonly className?: string
}

export const TopAuthorsChart: React.FC<TopAuthorsChartProps> = ({ data, className }) => {
  const chartData = data.names
    .slice(0, 10)
    .map((name, index) => ({
      name: name.length > 20 ? `${name.substring(0, 20)}...` : name,
      count: data.counts[index] || 0
    }))
    .reverse()

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Top Authors</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartWrapper>
          <ResponsiveContainer width="100%" height={320}>
          <BarChart
            data={chartData}
            layout="horizontal"
            margin={{ top: 5, right: 30, left: 80, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              type="number"
              tick={{ fontSize: 12 }}
              tickLine={false}
            />
            <YAxis 
              type="category"
              dataKey="name"
              tick={{ fontSize: 11 }}
              tickLine={false}
              width={80}
            />
            <Tooltip 
              formatter={(value) => [value, 'Papers']}
              labelStyle={{ color: '#333' }}
            />
            <Bar 
              dataKey="count" 
              fill="#FF6B6B" 
              radius={[0, 4, 4, 0]}
            />
          </BarChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </CardContent>
    </Card>
  )
}