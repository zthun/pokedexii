# Pokémon

Describe an individual Pokémon variety, including its dimensions, abilities,
types, weaknesses, artwork, and battle stats.

## Exports

| Export                                 | Kind      | Description                                              |
| -------------------------------------- | --------- | -------------------------------------------------------- |
| [`IZPokemon`](./pokemon.mts)           | Interface | A variety record with combat and display data.           |
| [`IZPokemonAbility`](./pokemon.mts)    | Interface | An ability name and its hidden-ability flag.             |
| [`IZPokemonStat`](./pokemon.mts)       | Interface | A base stat and its effort yield.                        |
| [`IZPokemonWeakness`](./pokemon.mts)   | Interface | An attacking type that deals double or quadruple damage. |
| [`ZPokemonBuilder`](./pokemon.mts)     | Class     | Builds variety records and supplies sample data.         |
| [`ZPokemonMaxBaseStat`](./pokemon.mts) | Constant  | The upper bound used to display individual base stats.   |
