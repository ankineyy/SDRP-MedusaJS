FROM node:22-slim

WORKDIR /server

COPY . .

RUN npm install

RUN npm run build

EXPOSE 9000

CMD ["sh", "-c", "cd .medusa/server && npm install && npm run predeploy && npm run start"]