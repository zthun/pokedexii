# Pokedexii API

`@zthun/pokedex-api` serves read-only JSON over HTTP for the Pokedexii web app
and other clients. It imports data from PokéAPI into MongoDB and serves requests
from the local database.

## Requirements and Configuration

- Node.js LTS for source or npm installations.
- A reachable MongoDB instance. The API uses the `pokedex` database and reads
  the connection URI from `DATABASE_URL`, which defaults to
  `mongodb://pokedex-mongo`.
- Outbound HTTPS access to PokéAPI while seeding empty collections. The API
  attempts seeding before it starts listening, so the first startup can take
  longer. It skips collections that already contain documents and logs import
  failures.

The server listens on port `3000` and serves resources under `/api`. Swagger UI
is available at
[`http://localhost:3000/api/docs`](http://localhost:3000/api/docs).

## Run from Source

Run these commands from the repository root after installing dependencies and
starting MongoDB locally on port `27017`.

```sh
yarn build
DATABASE_URL=mongodb://127.0.0.1:27017 yarn workspace @zthun/pokedex-api start
```

For watch mode with the Node.js inspector on port `9229`, use the workspace’s
`debug` script.

## Run from npm

```sh
npm install --global @zthun/pokedex-api
DATABASE_URL=mongodb://127.0.0.1:27017 pokedex-api
```

## Run in Docker

This example places MongoDB and the API on the same Docker network and keeps the
MongoDB data in a named volume.

```sh
docker network create pokedex
docker run -d --name pokedex-mongo --network pokedex \
  --mount source=pokedex-data,target=/data/db mongo:noble
docker run --rm --name pokedex-api --network pokedex \
  -p 127.0.0.1:3000:3000 zthun/pokedex-api
```

## HTTP Endpoints

| Collection        | List                  | Get one                         |
| ----------------- | --------------------- | ------------------------------- |
| Species           | `GET /api/species`    | `GET /api/species/{id-or-name}` |
| Pokémon varieties | `GET /api/pokemon`    | `GET /api/pokemon/{id-or-name}` |
| Types             | `GET /api/types`      | `GET /api/types/{id-or-name}`   |
| Evolution chains  | `GET /api/evolutions` | `GET /api/evolutions/{id}`      |

List endpoints accept `page` (starting at 1), `size`, and `search`. They return
`data` for the requested page and `count` for the total number of matches.
Species search also accepts a type name. Single-resource lookups return HTTP
`404` if the resource is missing.

After seeding, this request returns HTTP `200` and a JSON species record with
`id: 1`, `name: "bulbasaur"`, and `main: "bulbasaur"`.

```sh
curl --fail --include http://localhost:3000/api/species/bulbasaur
```
