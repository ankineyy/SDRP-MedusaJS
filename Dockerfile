FROM node:20-slim AS base

WORKDIR /app

# Ensure production defaults inside the container
ENV NODE_ENV=production \
    CI=true

#######################################################################
# Install production dependencies
#######################################################################
FROM base AS deps

COPY package.json package-lock.json ./

# Install only production dependencies for the final image
RUN npm ci --omit=dev

#######################################################################
# Build stage
#######################################################################
FROM base AS build

COPY package.json package-lock.json ./

# Install all dependencies (including dev) to be able to build
RUN npm ci

# Copy the rest of the source code
COPY . .

# Build the Medusa project
RUN npm run build

#######################################################################
# Runtime image
#######################################################################
FROM node:20-slim AS runner

WORKDIR /app

ENV NODE_ENV=production

# Copy production dependencies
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
