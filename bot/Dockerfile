FROM node:20-alpine

WORKDIR /usr/src/app

RUN apk add --no-cache python3 g++ make bash git

COPY package*.json tsconfig.json ./

RUN npm install

COPY src ./src
COPY ../credentials.json ./credentials.json

RUN npm run build

CMD ["node", "dist/index.js"]
