FROM node:22-slim

WORKDIR /server

COPY . .

RUN npm install

RUN npm run build

EXPOSE 9000

CMD ["npm", "run", "start"]
