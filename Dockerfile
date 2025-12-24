FROM node:24.12-alpine

WORKDIR /usr/src/cv-weboffice-api

COPY package.json ./
COPY package-lock.json ./
COPY . .

ENV WAIT_VERSION=2.12.1
ADD https://github.com/ufoscout/docker-compose-wait/releases/download/$WAIT_VERSION/wait /wait
RUN chmod +x /wait

USER node
