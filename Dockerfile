#######################################################################
# Base dependencies image - install deps ONCE
#######################################################################
FROM node:20-slim AS deps

WORKDIR /app

ENV NODE_ENV=development \
    CI=true

COPY package.json package-lock.json ./

# Single dependency install for all later stages
RUN npm ci

#######################################################################
# Build stage - reuse installed node_modules
#######################################################################
FROM deps AS build

# Copy the rest of the source code (filtered by .dockerignore)
COPY . .

# Build the Medusa project
RUN npm run build

#######################################################################
# Runtime image
#######################################################################
FROM node:20-slim AS runner

WORKDIR /app

ENV NODE_ENV=production

# Reuse dependencies from deps stage (includes dev deps, but avoids 2nd npm ci)
COPY --from=deps /app/node_modules ./node_modules

# Copy compiled application and required config/assets
COPY --from=build /app/dist ./dist
COPY --from=build /app/medusa-config.ts ./medusa-config.ts
COPY --from=build /app/package.json ./package.json

# Optional but commonly used static assets directory
COPY --from=build /app/static ./static

# Expose Medusa's default port
EXPOSE 9000

# Start the Medusa server
CMD ["npm", "run", "start"]


