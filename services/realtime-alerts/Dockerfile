# Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

FROM node:20-alpine AS base
WORKDIR /app

FROM base AS deps
COPY package*.json ./
COPY services/realtime-alerts/package.json ./services/realtime-alerts/
RUN npm ci --workspace=@flood-risk/realtime-alerts

FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY services/realtime-alerts ./services/realtime-alerts
COPY tsconfig.base.json ./
RUN npm run build --workspace=@flood-risk/realtime-alerts

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/services/realtime-alerts/dist ./dist
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3002
USER node
CMD ["node", "dist/server.js"]
