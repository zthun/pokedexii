# Pokedexii

Pokedexii is a self-hosted Pokédex for looking up Pokémon species, comparing
varieties and type matchups, and exploring evolution chains. The React web app
uses a NestJS API that imports PokéAPI data into MongoDB for local queries.

## Packages

| Package                                                  | Description                                                   |
| -------------------------------------------------------- | ------------------------------------------------------------- |
| [`@zthun/pokedex`](./packages/pokedex/README.md)         | Shared TypeScript models and builders for Pokédex data.       |
| [`@zthun/pokedex-api`](./packages/pokedex-api/README.md) | HTTP API for species, varieties, types, and evolution chains. |
| [`@zthun/pokedex-web`](./packages/pokedex-web/README.md) | Browser interface for browsing and searching the Pokédex.     |

## Local Development

Use Node.js LTS (24.15 or later in the 24.x line, or 26.x), Yarn 4.19.0, and
Docker with Compose. Clone the repository and run the following commands.

```sh
git clone https://github.com/zthun/pokedexii
cd pokedexii
yarn install
yarn workspace @zthun/pokedex build
docker compose up
```

Open
[`https://pokedexii.local.zthunworks.com`](https://pokedexii.local.zthunworks.com).
The [Compose configuration](./docker-compose.yml) runs Vite, the API in watch
mode, and MongoDB. The [reverse proxy](./.config/bouncerrc.mjs) sends `/api` to
the API service and the rest to Vite. The API attempts to seed empty MongoDB
collections from PokéAPI on startup.

You can also run the [web](./packages/pokedex-web/README.md#local-development)
and [API](./packages/pokedex-api/README.md#run-from-source) workspaces directly.

## Self-Hosting

The [web image](./packages/pokedex-web/README.md#run-in-docker) serves static
files and the [API image](./packages/pokedex-api/README.md#run-in-docker)
connects to MongoDB. Put both behind one public origin, forwarding `/api` to the
API and all other paths to the web server.

## Checks

`yarn check` runs TypeScript, `yarn lint` runs ESLint, `yarn test` runs Vitest
with coverage, and `yarn build` builds all three workspaces. `yarn make` cleans
generated output and runs all four steps.

## License

Pokedexii is licensed under the [MIT License](./LICENSE).
