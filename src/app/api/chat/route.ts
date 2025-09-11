import { openai } from '@ai-sdk/openai'
import { streamText, convertToModelMessages, UIMessage } from 'ai'

export const maxDuration = 30

export async function POST(req: Request) {
  try {
    const { messages }: { messages: UIMessage[] } = await req.json()
    
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'
    const [metricsResponse, analyticsResponse] = await Promise.all([
      fetch(`${baseUrl}/api/metrics`),
      fetch(`${baseUrl}/api/analytics`)
    ])
    
    const metrics = await metricsResponse.json()
    const analytics = await analyticsResponse.json()
    
    const systemPrompt = `You are an AI assistant specializing in quantum computing research analysis. 
    You have access to current metrics and analytics data about quantum computing research.
    
    Current Metrics Summary:
    - Total Papers: ${metrics.summary?.totalPapers || 0}
    - ArXiv Papers: ${metrics.summary?.arxivPapers || 0}
    - LinkedIn Posts: ${metrics.summary?.linkedinPosts || 0}
    - Most Active Framework: ${metrics.summary?.mostActiveFramework || 'Unknown'}
    
    Analytics Data:
    - Total Papers Analyzed: ${analytics.papers?.length || 0}
    - Frameworks: ${[...new Set(analytics.papers?.flatMap((p: { frameworks: string[] }) => p.frameworks) || [])].join(', ')}
    
    Guidelines:
    - Provide concise, data-driven insights about quantum computing research trends
    - Use markdown formatting for better readability
    - Include code examples when discussing technical concepts
    - Format lists and statistics clearly
    - Use **bold** for emphasis and \`inline code\` for technical terms
    - When showing code, use proper language tags for syntax highlighting`
    
    const result = streamText({
      model: openai('gpt-4o-mini'),
      system: systemPrompt,
      messages: convertToModelMessages(messages),
      temperature: 0.7
    })
    
    return result.toUIMessageStreamResponse()
  } catch (error) {
    console.error('Chat API error:', error)
    return new Response(
      JSON.stringify({ error: 'Failed to process chat request' }), 
      { 
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    )
  }
}