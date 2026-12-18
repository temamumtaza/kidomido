# syntax=docker/dockerfile:1.7
# Production multi-stage Dockerfile for Kidomido Next.js 15 Standalone (ARM64 / AMD64)
# Lean image (~130 MB), low RAM footprint (~70 MB), Coolify-ready on port 8080.

FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ARG NEXT_PUBLIC_MARKETING_URL=https://kidomido.id
ARG NEXT_PUBLIC_LMS_URL=https://learn.kidomido.id
ARG NEXT_PUBLIC_META_PIXEL_ID=
ARG NEXT_PUBLIC_WHATSAPP_NUMBER=6281236440576
ARG NEXT_PUBLIC_PROMO_END_ISO=
ENV NEXT_PUBLIC_MARKETING_URL=$NEXT_PUBLIC_MARKETING_URL
ENV NEXT_PUBLIC_LMS_URL=$NEXT_PUBLIC_LMS_URL
ENV NEXT_PUBLIC_META_PIXEL_ID=$NEXT_PUBLIC_META_PIXEL_ID
ENV NEXT_PUBLIC_WHATSAPP_NUMBER=$NEXT_PUBLIC_WHATSAPP_NUMBER
ENV NEXT_PUBLIC_PROMO_END_ISO=$NEXT_PUBLIC_PROMO_END_ISO
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV HOSTNAME=0.0.0.0
ENV PORT=8080

RUN addgroup --system --gid 1001 nodejs \
 && adduser --system --uid 1001 nextjs

# Copy standalone Next.js server + static assets + runtime MDX/research/private PDFs
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/content ./content
COPY --from=builder --chown=nextjs:nodejs /app/research ./research
COPY --from=builder --chown=nextjs:nodejs /app/private-downloads ./private-downloads

USER nextjs
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/api/health || exit 1

CMD ["node", "server.js"]
