FROM docker.io/library/node:22-alpine
WORKDIR /srv/homeapi

# Dependencies are installed here, outside the mounted app/ folder
COPY package*.json ./
RUN npm ci

# Source code (in dev, ./app is mounted over this)
COPY app ./app

CMD ["node", "app/index.js"]
