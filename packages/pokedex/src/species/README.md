# Species

Group Pokémon varieties into a species and identify the default variety. Species
records also carry capture rate, base happiness, and an evolution chain ID.

## Exports

| Export                             | Kind      | Description                                                                           |
| ---------------------------------- | --------- | ------------------------------------------------------------------------------------- |
| [`IZSpecies`](./species.mts)       | Interface | Species metadata, variety names, and default variety data.                            |
| [`ZSpeciesBuilder`](./species.mts) | Class     | Builds species records and derives artwork and types from a supplied default variety. |
