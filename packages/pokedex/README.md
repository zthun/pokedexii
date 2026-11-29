# Pokedexii Library

`@zthun/pokedex` provides the TypeScript models shared by Pokedexii Web and
Pokedexii API. Use the models to type API responses and the fluent builders to
create sample data for tests and demos.

## Installation

```sh
npm install @zthun/pokedex
```

The package provides ESM and CommonJS entry points. The species, type, and
evolution builders use `structuredClone`, so run them in a browser or Node.js
runtime that provides it.

The 2.1.4 package places its TypeScript declarations in `dist/index.d.mts`. Its
exports map points to `dist/types/index.d.mts`, so TypeScript projects using
`node16`, `nodenext`, or `bundler` module resolution can report `TS7016` when
importing the package.

## Example

```js
import { ZPokemonBuilder, ZSpeciesBuilder } from "@zthun/pokedex";

const bulbasaur = new ZPokemonBuilder().bulbasaur().build();
const species = new ZSpeciesBuilder().bulbasaur().main(bulbasaur).build();

console.log(species.main); // "bulbasaur"
console.log(species.types); // ["grass", "poison"]
```

## Features

| Feature                                | Description                                                                    |
| -------------------------------------- | ------------------------------------------------------------------------------ |
| [Evolution](./src/evolution/README.md) | Build branching evolution chains and describe the requirements for each stage. |
| [Gender](./src/gender/README.md)       | Specify gender requirements for evolution.                                     |
| [Pokémon](./src/pokemon/README.md)     | Model individual varieties, stats, abilities, and weaknesses.                  |
| [Resource](./src/resource/README.md)   | Identify records by numeric ID and resource name.                              |
| [Species](./src/species/README.md)     | Group varieties and select the default variety.                                |
| [Type](./src/type/README.md)           | Describe offensive and defensive damage relations.                             |
