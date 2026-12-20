import type { IZPokemon } from "../pokemon/pokemon.mjs";
import { ZPokemonBuilder } from "../pokemon/pokemon.mjs";
import type { IZResource } from "../resource/resource.mjs";
import type { ZType } from "../type/type.mjs";

/**
 * Groups Pokémon varieties under a species and identifies its default variety.
 */
export interface IZSpecies extends IZResource {
  /**
   * The national id of the pokemon species.
   */
  id: number;

  /**
   * The base happiness.
   */
  happiness: number;

  /**
   * The capture rate.
   */
  capture: number;

  /**
   * The id of the evolution chain for the species.
   */
  evolution: number;

  /**
   * The artwork URL of the default variety, when available.
   */
  artwork?: string;

  /**
   * The pokemon variants included in the species.
   */
  varieties: string[];

  /**
   * The default variety of pokemon that represents the species.
   */
  main: string;

  /**
   * The types of the main variant of the species.
   */
  types: ZType[];
}

/**
 * Builds a species record and associates it with its Pokémon varieties.
 */
export class ZSpeciesBuilder {
  private _species: IZSpecies;

  /**
   * Initializes a new instance of this object.
   *
   * Starts with a placeholder species and an empty variety list.
   */
  public constructor() {
    this._species = {
      id: 0,
      slug: "missingno",
      happiness: 0,
      capture: 0,
      evolution: 0,
      varieties: [],
      main: "missingno",
      types: [],
    };
  }

  /**
   * Sets the species ID.
   *
   * @param id -
   *        The National Pokedex number.
   * @returns
   *        This builder.
   */
  public id(id: number) {
    this._species.id = id;
    return this;
  }

  /**
   * Sets the species name.
   *
   * @param name -
   *        The species resource name.
   * @returns
   *        This builder.
   */
  public name(name: string) {
    this._species.slug = name;
    return this;
  }

  /**
   * Sets the base happiness.
   *
   * @param val -
   *        The starting happiness value.
   * @returns
   *        This builder.
   */
  public happiness(val: number) {
    this._species.happiness = val;
    return this;
  }

  /**
   * Sets the capture rate.
   *
   * @param val -
   *        The species capture rate.
   * @returns
   *        This builder.
   */
  public capture(val: number) {
    this._species.capture = val;
    return this;
  }

  /**
   * Sets the associated evolution chain.
   *
   * @param id -
   *        The numeric evolution chain ID.
   * @returns
   *        This builder.
   */
  public evolution(id: number) {
    this._species.evolution = id;
    return this;
  }

  /**
   * Replaces the list of Pokémon varieties.
   *
   * @param varieties -
   *        The resource names of the varieties.
   * @returns
   *        This builder.
   */
  public varieties(varieties: string[]) {
    this._species.varieties = varieties;
    return this;
  }

  /**
   * Adds a Pokémon variety.
   *
   * @param variety -
   *        The resource name of the variety.
   * @param main -
   *        Whether to set this variety as the default. Defaults to false.
   * @returns
   *        This builder.
   */
  public variety(variety: string, main = false) {
    const species = this.varieties(this._species.varieties.concat([variety]));
    return main ? species.main(variety) : species;
  }

  /**
   * Sets the default variety and uses its artwork and types when given a record.
   *
   * @param pokemon -
   *        A variety resource name or a Pokémon record.
   * @returns
   *        This builder.
   */
  public main(pokemon: string | IZPokemon) {
    const variety = typeof pokemon === "string" ? pokemon : pokemon.slug;
    this._species.main = variety;
    return typeof pokemon === "object"
      ? this.artwork(pokemon.artwork).types(pokemon.types)
      : this;
  }

  /**
   * Sets or clears the artwork URL.
   *
   * @param artwork -
   *        The artwork URL, or undefined to clear it.
   * @returns
   *        This builder.
   */
  public artwork(artwork?: string) {
    this._species.artwork = artwork;
    return this;
  }

  /**
   * Replaces the types shown for the species.
   *
   * @param types -
   *        The types of the default variety.
   * @returns
   *        This builder.
   */
  public types(types: ZType[]) {
    this._species.types = types;
    return this;
  }

  /**
   * Applies sample species data for Bulbasaur.
   *
   * @returns
   *        This builder.
   */
  public bulbasaur() {
    return this.name("bulbasaur")
      .id(1)
      .happiness(50)
      .capture(45)
      .evolution(1)
      .variety("bulbasaur")
      .main(new ZPokemonBuilder().bulbasaur().build());
  }

  /**
   * Applies sample species data for Charmander.
   *
   * @returns
   *        This builder.
   */
  public charmander() {
    return this.name("charmander")
      .id(4)
      .happiness(50)
      .capture(45)
      .evolution(2)
      .variety("charmander")
      .main(new ZPokemonBuilder().charmander().build());
  }

  /**
   * Applies sample species data for Charizard.
   *
   * @returns
   *        This builder.
   */
  public charizard() {
    return this.name("charizard")
      .id(6)
      .happiness(50)
      .capture(45)
      .evolution(2)
      .variety("charizard")
      .variety("charizard-mega-x")
      .variety("charizard-mega-y")
      .variety("charizard-gmax")
      .main(new ZPokemonBuilder().charizard().build());
  }

  /**
   * Applies sample species data for Squirtle.
   *
   * @returns
   *        This builder.
   */
  public squirtle() {
    return this.name("squirtle")
      .id(7)
      .happiness(50)
      .capture(45)
      .evolution(3)
      .variety("squirtle")
      .main(new ZPokemonBuilder().squirtle().build());
  }

  /**
   * Applies sample species data for Pikachu.
   *
   * @returns
   *        This builder.
   */
  public pikachu() {
    return this.name("pikachu")
      .id(25)
      .happiness(50)
      .capture(190)
      .evolution(10)
      .variety("pikachu")
      .variety("pikachu-rock-star")
      .variety("pikachu-belle")
      .variety("pikachu-pop-star")
      .variety("pikachu-phd")
      .variety("pikachu-phd")
      .variety("pikachu-libre")
      .variety("pikachu-cosplay")
      .variety("pikachu-original-cap")
      .variety("pikachu-hoenn-cap")
      .variety("pikachu-sinnoh-cap")
      .variety("pikachu-unova-cap")
      .variety("pikachu-kalos-cap")
      .variety("pikachu-alola-cap")
      .variety("pikachu-partner-cap")
      .variety("pikachu-starter")
      .variety("pikachu-world-cap")
      .variety("pikachu-gmax")
      .main(new ZPokemonBuilder().pikachu().build());
  }

  /**
   * Applies sample species data for Ralts.
   *
   * @returns
   *        This builder.
   */
  public ralts() {
    return this.name("ralts")
      .id(280)
      .happiness(35)
      .capture(235)
      .evolution(140)
      .variety("ralts")
      .main(new ZPokemonBuilder().ralts().build());
  }

  /**
   * Applies sample species data for Kirlia.
   *
   * @returns
   *        This builder.
   */
  public kirlia() {
    return this.name("kirlia")
      .id(281)
      .happiness(35)
      .capture(120)
      .evolution(140)
      .variety("kirlia")
      .main(new ZPokemonBuilder().kirlia().build());
  }

  /**
   * Applies sample species data for Gardevoir.
   *
   * @returns
   *        This builder.
   */
  public gardevoir() {
    return this.name("gardevoir")
      .id(282)
      .happiness(35)
      .capture(45)
      .evolution(140)
      .variety("gardevoir")
      .variety("gardevoir-mega")
      .main(new ZPokemonBuilder().gardevoir().build());
  }

  /**
   * Applies sample species data for Gallade.
   *
   * @returns
   *        This builder.
   */
  public gallade() {
    return this.name("gallade")
      .id(475)
      .happiness(35)
      .capture(45)
      .evolution(140)
      .variety("gallade")
      .variety("gallade-mega")
      .main(new ZPokemonBuilder().gallade().build());
  }

  /**
   * Builds a species record.
   *
   * @returns
   *        A deep copy of the current species record.
   */
  public build() {
    return structuredClone(this._species);
  }
}
