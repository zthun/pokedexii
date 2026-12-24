FROM node:lts AS setup
RUN npm install --global corepack && corepack enable
WORKDIR /usr/dev
COPY . .
RUN yarn install

FROM setup AS check
RUN yarn check

FROM setup AS analyze
RUN yarn lint

FROM setup AS test
RUN yarn test

FROM setup AS build
RUN yarn build

FROM build AS release
USER root
RUN git config --global credential.helper store && \
    git config --global user.name "Circle CI" && \
    git config --global user.email "circle-ci@zthunworks.com" && \
    git remote set-url origin https://github.com/zthun/pokedexii && \
    git remote -v && \
    git checkout latest
RUN --mount=type=secret,id=GIT_CREDENTIALS,dst=/root/.git-credentials npx lerna version --conventional-commits --yes --no-push -m "ci: version [skip ci]" && \
    yarn install && \
    git add . && \
    git commit --allow-empty -m "ci: update yarn lockfile [skip ci]" && \
    git push && \
    git push --tags
RUN --mount=type=secret,id=NPM_ID_TOKEN,env=NPM_ID_TOKEN,required=true \
    --mount=type=secret,id=GH_TOKEN,env=GH_TOKEN,required=true \
    CIRCLECI=true npx lerna publish from-package --yes

FROM node:lts-alpine AS pokedex-web-install
RUN npm install -g @zthun/pokedex-web

FROM nginx:stable-alpine AS pokedex-web
COPY --from=pokedex-web-install /usr/local/lib/node_modules/@zthun/pokedex-web/dist/. /usr/share/nginx/html/

FROM node:lts-bullseye-slim AS pokedex-api
RUN npm install -g @zthun/pokedex-api
EXPOSE 3000
CMD ["pokedex-api"]
