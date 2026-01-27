FROM node:22-slim

# Install system dependencies
RUN apt-get update && apt-get install -y \
    python3 \
    make \
    g++ \
    curl \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /server

# Install dependencies separately for better caching
COPY package*.json ./
RUN npm install

# Copy source and build
COPY . .
RUN npm run build

# Set environment variables for runtime
ENV NODE_ENV=production

# Ensure the admin index.html was actually generated where Medusa expects it
RUN ls -la .medusa/server/public/admin/index.html

EXPOSE 9000

CMD ["npm", "run", "start"]
