# Pokedexii Web

`@zthun/pokedex-web` is a React app for searching Pokémon species, viewing
varieties and battle stats, following evolution chains, and comparing type
matchups. It reads data from [Pokedexii API](../pokedex-api/README.md).

## Local Development

From the repository root, install dependencies and build the shared library
before starting Vite.

```sh
yarn install
yarn workspace @zthun/pokedex build
yarn workspace @zthun/pokedex-web start
```

Vite listens on port `5173`. For an app with working API requests, start the
[repository’s Docker Compose stack](../../README.md#local-development) or put
Vite behind a reverse proxy that forwards `/api` to the API service on the same
origin.

## Host the Static Build

Run `yarn build` from the repository root and serve `packages/pokedex-web/dist/`
as the web root. The published npm package also contains the build under
`dist/`. Forward requests for `/api` and its subpaths to Pokedexii API,
preserving the `/api` prefix. Serve both through the same scheme, host, and port
so the browser can load the data.

The app uses hash routing. For example, `/#/pokemon/bulbasaur` opens the
Bulbasaur species page and `/#/types` opens the type list.

## Run in Docker

```sh
docker run --rm -p 127.0.0.1:5173:80 zthun/pokedex-web
```

The image serves static files on port `80` inside the container. When deploying
it with the API image, direct web traffic to this container and `/api` traffic
to the API container on port `3000` through a shared reverse proxy. Open the
proxy’s URL to browse the Pokédex.
