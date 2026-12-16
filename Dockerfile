# Image du site lafalescale.fr, construite par Google Cloud Build et publiée sur Cloud Run.

# 1. Compilation du site (Vite) et du serveur (Express)
FROM node:22-slim AS compilation
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

# 2. Image finale, avec seulement ce qui sert à faire tourner le site
FROM node:22-slim
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund && npm cache clean --force
COPY --from=compilation /app/dist ./dist
# Cloud Run fournit la variable PORT ; 3000 par défaut en local.
EXPOSE 3000
USER node
CMD ["node", "dist/server.cjs"]
