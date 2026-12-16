# Image utilisée par Google Cloud Run pour publier lafalescale.fr depuis GitHub.
FROM node:22-slim

WORKDIR /app

# Dépendances (y compris celles de compilation)
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# Compilation du site (Vite) et du serveur Express
COPY . .
RUN npm run build && npm prune --omit=dev

ENV NODE_ENV=production
# Cloud Run fournit la variable PORT ; 3000 par défaut en local.
EXPOSE 3000
CMD ["node", "dist/server.cjs"]
