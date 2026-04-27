# Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

FROM node:20-alpine AS base
WORKDIR /app
RUN apk add --no-cache libc6-compat

# Install dependencies
FROM base AS deps
COPY package*.json ./
COPY packages/data-connectors/package.json ./packages/data-connectors/
COPY packages/geo-processing/package.json ./packages/geo-processing/
COPY services/api/package.json ./services/api/
RUN npm ci --workspace=@flood-risk/api --workspace=@flood-risk/data-connectors --workspace=@flood-risk/geo-processing

# Build
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY packages/data-connectors ./packages/data-connectors
COPY packages/geo-processing ./packages/geo-processing
COPY services/api ./services/api
COPY tsconfig.base.json ./
RUN npm run build --workspace=@flood-risk/data-connectors
RUN npm run build --workspace=@flood-risk/geo-processing
RUN npm run build --workspace=@flood-risk/api

# Runtime
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/services/api/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY services/api/src/migrations ./migrations

EXPOSE 3001
USER node
CMD ["node", "dist/server.js"]
