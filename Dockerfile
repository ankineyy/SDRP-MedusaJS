FROM node:20-slim

WORKDIR /app

COPY . .

RUN npm i

RUN npm run build

EXPOSE 9000

# Start the Medusa server
CMD ["npm", "run", "start"]

