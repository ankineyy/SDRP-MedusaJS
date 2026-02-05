FROM node:22-slim

WORKDIR /app

COPY . .

RUN npm install
RUN npm run build

WORKDIR /app/.medusa/server

EXPOSE 9000

CMD ["npm", "run", "start"]
