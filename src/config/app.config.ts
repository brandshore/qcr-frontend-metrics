export const AppConfig = {
  API: {
    BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
    TIMEOUT: 30000,
    RETRY_ATTEMPTS: 3
  },

  UI: {
    REFRESH_INTERVAL: 5 * 60 * 1000,
    CHART_COLORS: {
      PRIMARY: '#FF6B6B',
      SECONDARY: '#94a3b8',
      SUCCESS: '#22c55e',
      WARNING: '#f59e0b',
      DANGER: '#ef4444',
      INFO: '#3b82f6'
    },
    ANIMATION_DURATION: 300
  },

  FEATURES: {
    ENABLE_MOCK_DATA: false,
    ENABLE_DEBUG_MODE: process.env.NODE_ENV === 'development',
    ENABLE_ANALYTICS: false
  },

  PAGINATION: {
    DEFAULT_PAGE_SIZE: 10,
    PAGE_SIZE_OPTIONS: [10, 20, 50, 100]
  },

  CHART: {
    MAX_HEIGHT: 300,
    LEGEND_POSITION: 'bottom',
    DATE_ROTATION: 20,
    TREND_COLORS: {
      DAILY_PUBLICATIONS: '#94a3b8',
      SEVEN_DAY_TREND: '#FF6B6B'
    }
  }
} as const

export const getEnvironment = (): 'development' | 'production' | 'test' => {
  return process.env.NODE_ENV as 'development' | 'production' | 'test' || 'development'
}

export const isProduction = (): boolean => {
  return getEnvironment() === 'production'
}

export const isDevelopment = (): boolean => {
  return getEnvironment() === 'development'
}

export const isTest = (): boolean => {
  return getEnvironment() === 'test'
}