import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartWrapper } from './chart-wrapper'

interface ResearchTypesChartProps {
  readonly data: Record<string, number>
  readonly className?: string
}

const COLORS = [
  '#FF4A4F',    // QCR Primary Red
  '#5CD09F',    // QCR Topic General
  '#4BA0DE',    // QCR Topic QML
  '#C651EF',    // QCR Topic Graph
  '#6A4BEA',    // QCR Topic Simulation
  '#E59449',    // QCR Topic Optimization
  '#FF7575',    // QCR Topic Sampling
  '#27559B'     // QCR Primary Blue
]

export const ResearchTypesChart: React.FC<ResearchTypesChartProps> = ({ data, className }) => {
  const chartData = Object.entries(data)
    .sort(([,a], [,b]) => b - a)
    .map(([name, value]) => ({ 
      name: name.replace(/[-_]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()), 
      value 
    }))

  const renderCustomizedLabel = ({ 
    cx = 0, 
    cy = 0, 
    midAngle = 0, 
    innerRadius = 0, 
    outerRadius = 0, 
    percent = 0 
  }: {
    readonly cx?: number
    readonly cy?: number
    readonly midAngle?: number
    readonly innerRadius?: number
    readonly outerRadius?: number
    readonly percent?: number
  }) => {
    if (percent < 0.05) return null
    
    const RADIAN = Math.PI / 180
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5
    const x = cx + radius * Math.cos(-midAngle * RADIAN)
    const y = cy + radius * Math.sin(-midAngle * RADIAN)

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        fontSize={12}
        fontWeight="600"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    )
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Research Types</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartWrapper>
          <ResponsiveContainer width="100%" height={320}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomizedLabel}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value, name) => [value, name]}
              labelStyle={{ color: '#333' }}
            />
            <Legend 
              verticalAlign="bottom" 
              height={36}
              formatter={(value) => <span style={{ fontSize: '12px' }}>{value}</span>}
            />
          </PieChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </CardContent>
    </Card>
  )
}