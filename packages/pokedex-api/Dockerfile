FROM node:lts-bullseye-slim
ARG VERSION=latest
RUN npm install -g @zthun/pokedex-api@${VERSION}
EXPOSE 3000
CMD ["pokedex-api"]