FROM node:22-slim

WORKDIR /app

COPY . .

RUN yarn install --immutable

RUN yarn build

EXPOSE 9000

CMD ["yarn", "start"]
