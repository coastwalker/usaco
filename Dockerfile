# Stage 1: Build & obfuscate frontend bundle
FROM node:22-slim AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY index.html vite.config.js ./
COPY public ./public
COPY scripts ./scripts
COPY server ./server
COPY src ./src
COPY data ./data

RUN npm run build && rm -rf dist/data

# Stage 2: Production runtime with native USACO compilers (Python 3, C++17, Java)
FROM node:22-slim AS runtime

RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 \
    g++ \
    default-jdk-headless \
    ca-certificates \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY server ./server
COPY data ./data
COPY --from=builder /app/dist ./dist

# Keep app code and test data read-only to the unprivileged judge user
RUN chown -R root:root /app && chmod -R a-w /app

ENV NODE_ENV=production
ENV PORT=8080

EXPOSE 8080

USER node

CMD ["node", "server/index.js"]
