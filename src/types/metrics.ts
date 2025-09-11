export interface MetricsResponse {
  readonly stats: {
    readonly totalPapers: number
    readonly analyzedCount: number
    readonly lastUpdate: string
    readonly totalLinkedInPosts: number
    readonly analyzedLinkedInPosts: number
    readonly linkedInLastUpdate: string | null
  }
  readonly frameworks: Record<string, number>
  readonly applications: Record<string, number>
  readonly algorithms: Record<string, number>
  readonly qubitTechnology: Record<string, number>
  readonly maturity: Record<string, number>
  readonly platforms: Record<string, number>
  readonly qubitStats: {
    readonly average: number
    readonly maximum: number
    readonly minimum: number
    readonly papersWithCount: number
  }
  readonly trend: {
    readonly dates: readonly string[]
    readonly counts: readonly number[]
  }
  readonly authors: {
    readonly names: readonly string[]
    readonly counts: readonly number[]
  }
  readonly linkedin: {
    readonly totalPosts: number
    readonly analyzedPosts: number
    readonly companies: number
    readonly engagementGrowth: string
    readonly skillDemand: number
  } | null
}

export interface Paper {
  readonly id: string
  readonly title: string
  readonly authors: readonly string[]
  readonly published: string
  readonly arxiv_id?: string
  readonly frameworks: readonly string[]
  readonly analyzed: boolean
  readonly abstract: string
  readonly research_applications: readonly string[]
  readonly hardware_platforms: readonly string[]
  readonly algorithm_type: string | null
  readonly research_maturity: string | null
  readonly qubit_technology: string | null
  readonly quantum_advantage: string | null
  readonly source: 'arxiv' | 'linkedin'
  readonly content?: string
  readonly url: string
  readonly posted_at: string
  readonly engagement?: {
    readonly likes?: number
    readonly comments?: number
  }
}

export interface RefreshResponse {
  readonly status: string
  readonly message: string
}

export interface EvidenceMetric {
  readonly id: string
  readonly title: string
  readonly value: string | number
  readonly description: string
  readonly trend?: 'up' | 'down' | 'stable'
  readonly percentage?: number
  readonly category: 'publications' | 'engagement' | 'impact' | 'growth'
}

export interface EvidenceCard {
  readonly id: string
  readonly source: 'arxiv' | 'linkedin' | 'combined'
  readonly metric: string
  readonly label: string
  readonly title: string
  readonly narrative: string
  readonly metrics?: readonly EvidenceMetric[]
  readonly dateRange?: string
}

export interface PublicationGrowthData {
  readonly month: string
  readonly publications: number
  readonly cumulative: number
}

export interface EngagementMetrics {
  readonly views: number
  readonly downloads: number
  readonly citations: number
  readonly shares: number
}

export interface DashboardState {
  readonly loading: boolean
  readonly error: string | null
  readonly evidenceCards: readonly EvidenceCard[]
  readonly chartData: readonly PublicationGrowthData[]
  readonly metricsData: MetricsResponse | null
  readonly selectedSource: 'arxiv' | 'linkedin' | 'all'
  readonly dateRange: {
    readonly start: string
    readonly end: string
  }
}

export interface AnalyticsData extends Paper {
  readonly analysisDetails: {
    readonly frameworkDetection: {
      readonly detected: readonly string[]
      readonly reasoning: string
    }
    readonly researchType: {
      readonly classification: string
      readonly categories: readonly string[]
      readonly reasoning: string
    }
    readonly contentExtraction: {
      readonly abstractLength: number
      readonly contentLength: number
      readonly extractedSections: readonly string[]
      readonly processingStatus: string
    }
    readonly analysisQuality: {
      readonly contentAnalyzed: number
      readonly frameworksSearched: readonly string[]
      readonly frameworksFound: number
      readonly hasFullText: boolean
    }
  }
}