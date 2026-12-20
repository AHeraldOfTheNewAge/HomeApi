FROM docker.io/library/node:22-alpine
WORKDIR /srv/homeapi

COPY package*.json ./
RUN npm ci

COPY tsconfig.json ./
COPY app ./app

CMD ["npx", "tsx", "app/index.ts"]