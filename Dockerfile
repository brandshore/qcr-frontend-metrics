# Multi-stage Dockerfile for QCR Frontend Metrics
# Optimized for Next.js production deployment

ARG NODE_VERSION=22
ARG LINUX_VERSION=alpine3.20

# Stage 1: Dependencies
FROM node:${NODE_VERSION}-${LINUX_VERSION} AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

# Stage 2: Builder
FROM node:${NODE_VERSION}-${LINUX_VERSION} AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .

# Build Next.js application
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production
RUN npm run build

# Stage 3: Production image
FROM node:${NODE_VERSION}-${LINUX_VERSION} AS runner
WORKDIR /app

# Create non-root user
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nextjs -u 1001

# Copy production files
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=deps /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/next.config.mjs ./next.config.mjs

# Set ownership
RUN chown -R nextjs:nodejs /app

# Environment variables
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3001
ENV HOSTNAME="0.0.0.0"

# Switch to non-root user
USER nextjs

# Expose port
EXPOSE 3001

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3001/api/health', (r) => {r.statusCode === 200 ? process.exit(0) : process.exit(1);})" || exit 1

# Start Next.js
CMD ["npm", "start"]