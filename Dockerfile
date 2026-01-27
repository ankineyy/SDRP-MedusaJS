FROM node:22-slim

WORKDIR /server

# 1. Cài dependency ở root
COPY package*.json ./
RUN npm install --legacy-peer-deps

# 2. Copy source
COPY . .

# 3. Build production (giả sử script build đã gọi `medusa build`)
RUN npm run build

EXPOSE 9000

# 4. Start command theo docs: cài deps trong .medusa/server, chạy predeploy rồi start
CMD ["sh", "-c", "cd .medusa/server && npm install && npm run predeploy && npm run start"]