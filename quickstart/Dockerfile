# Build context: the repository root (see docker-compose.yml).
# The RapidAPI key is NOT a build argument: it is read at runtime by the proxy route
# (example-nextjs/app/api/addressperfect/[...path]/route.js) from the RAPIDAPI_KEY env var.

# --- 1. Build the library (dist/) ----------------------------------------------------------
FROM node:24-alpine AS lib
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts
COPY src ./src
RUN npm run build

# --- 2. Build the Next.js example against the local library (file:..) --------------------
FROM node:24-alpine AS web
ENV NEXT_TELEMETRY_DISABLED=1
WORKDIR /app
COPY package.json package-lock.json ./
# Production deps of the library (react-select, peers) so dist/ resolves its imports.
RUN npm ci --omit=dev --ignore-scripts
COPY --from=lib /app/dist ./dist
WORKDIR /app/example-nextjs
COPY example-nextjs/package.json example-nextjs/package-lock.json ./
# --ignore-scripts: the file:.. dependency would otherwise run the library's "prepare" (rebuild).
RUN npm ci --ignore-scripts
COPY example-nextjs ./
RUN npm run build

# --- 3. Runtime ----------------------------------------------------------------------------
FROM node:24-alpine
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
WORKDIR /app
COPY --from=web --chown=node:node /app /app
USER node
WORKDIR /app/example-nextjs
EXPOSE 3000
CMD ["npx", "next", "start", "-p", "3000"]
