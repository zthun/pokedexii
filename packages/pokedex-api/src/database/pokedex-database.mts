/** Nest injection token for the Pokedex document database. */

/** Relational database for pokemon data. */
export const ZDatabaseTokenRelational = Symbol();

/**
 * @deprecated Move to use the relational database.
 */
export const ZDatabaseTokenDocument = Symbol();

/** MongoDB collection names used by the API and its PokeAPI importer. */
export enum ZPokedexCollection {
  Ability = "ability",
  Berry = "berry",
  BerryFirmness = "berry-firmness",
  BerryFlavor = "berry-flavor",
  Characteristic = "characteristic",
  ContestEffect = "contest-effect",
  ContestType = "contest-type",
  EggGroup = "egg-group",
  EncounterCondition = "encounter-condition",
  EncounterConditionValue = "encounter-condition-value",
  EncounterMethod = "encounter-method",
  EvolutionChain = "evolution-chain",
  EvolutionTrigger = "evolution-trigger",
  Gender = "gender",
  Generation = "generation",
  GrowthRate = "growth-rate",
  Item = "item",
  ItemAttribute = "item-attribute",
  ItemCategory = "item-category",
  ItemFlingEffect = "item-fling-effect",
  ItemPocket = "item-pocket",
  Language = "language",
  Location = "location",
  LocationArea = "location-area",
  Machine = "machine",
  Move = "move",
  MoveAilment = "move-ailment",
  MoveBattleStyle = "move-battle-style",
  MoveCategory = "move-category",
  MoveDamageClass = "move-damage-class",
  MoveLearnMethod = "move-learn-method",
  MoveTarget = "move-target",
  Nature = "nature",
  PalParkArea = "pal-park-area",
  PokeathlonStat = "pokeathlon-stat",
  Pokedex = "pokedex",
  Pokemon = "pokemon",
  PokemonColor = "pokemon-color",
  PokemonForm = "pokemon-form",
  PokemonHabitat = "pokemon-habitat",
  PokemonShape = "pokemon-shape",
  PokemonSpecies = "pokemon-species",
  Region = "region",
  Stat = "stat",
  SuperContestEffect = "super-contest-effect",
  Type = "type",
  Version = "version",
  VersionGroup = "version-group",
}
