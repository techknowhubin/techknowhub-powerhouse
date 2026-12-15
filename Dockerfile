# syntax=docker/dockerfile:1

FROM node:22-slim AS builder
WORKDIR /app

# Install dependencies from package.json without the Windows lockfile so Linux
# optional native bindings (rolldown, oxc-parser, tailwindcss/oxide) resolve cleanly.
COPY package.json ./
RUN npm install --no-audit --no-fund --include=dev --include=optional

# Build-time public env vars inlined into the Vite client bundle by Coolify
ARG VITE_SUPABASE_URL
ARG VITE_SUPABASE_PUBLISHABLE_KEY
ENV VITE_SUPABASE_URL=$VITE_SUPABASE_URL
ENV VITE_SUPABASE_PUBLISHABLE_KEY=$VITE_SUPABASE_PUBLISHABLE_KEY

COPY . .
RUN npm run build

FROM node:22-slim AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000

COPY --from=builder /app/.output ./.output

EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
