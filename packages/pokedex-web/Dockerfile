FROM node:lts-alpine AS pokedex-web-install
ARG VERSION=latest
RUN npm install -g @zthun/pokedex-web@${VERSION}

FROM nginx:stable-alpine
COPY --from=pokedex-web-install /usr/local/lib/node_modules/@zthun/pokedex-web/dist/. /usr/share/nginx/html/