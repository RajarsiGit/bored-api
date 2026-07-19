FROM node:20-alpine

WORKDIR /usr/src/app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

RUN npm install -g pm2

ENV PORT=80
EXPOSE 80

CMD [ "npm", "run", "start:prod" ]
