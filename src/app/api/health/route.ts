import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'qcr-frontend-metrics',
    timestamp: new Date().toISOString()
  })
}