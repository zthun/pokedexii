import type { IZSpecies } from "@zthun/pokedex";
import { ZSpeciesBuilder } from "@zthun/pokedex";

import { ZPokedexCollection } from "../database/pokedex-database.mjs";
import type { IPokeApiPokemon } from "../pokemon/pokemon.mjs";
import type { IPokeApiResource } from "../resource/resource.mjs";
import { ZPokeApiResource } from "../resource/resource.mjs";

interface IPokeApiSpeciesGenus {
  genus: string;
  language: IPokeApiResource;
}

interface IPokeApiSpeciesFlavorText {
  flavor_text: string;
  language: IPokeApiResource;
  version: IPokeApiResource;
}

interface IPokeApiSpeciesName {
  language: IPokeApiResource;
  name: string;
}

interface IPokeApiSpeciesPalParkEncounter {
  area: IPokeApiResource;
  base_score: 90;
  rate: 3;
}

interface IPokeApiSpeciesPokedexNumbers {
  entry_number: number;
  pokedex: IPokeApiResource;
}

interface IPokeApiSpeciesVariety {
  is_default: boolean;
  pokemon: IPokeApiResource;
}

/** Species document received from PokeAPI, optionally enriched by the database query. */
export interface IPokeApiSpecies {
  /** The starting happiness value. */
  base_happiness: number;
  /** The species capture rate. */
  capture_rate: number;
  /** The Pokedex color category. */
  color: IPokeApiResource;
  /** References to the species’ egg groups. */
  egg_groups: IPokeApiResource[];
  /** The reference to the evolution chain. */
  evolution_chain: IPokeApiResource;
  /** The upstream reference to the preceding species. */
  evolves_from_species: IPokeApiResource;
  /** Localized Pokedex descriptions by version. */
  flavor_text_entries: IPokeApiSpeciesFlavorText[];
  /** The upstream descriptions of alternate forms. */
  form_descriptions: unknown[];
  /** Whether the species can switch forms. */
  forms_switchable: boolean;
  /** The upstream gender ratio encoding. */
  gender_rate: number;
  /** The localized genus descriptions. */
  genera: IPokeApiSpeciesGenus[];
  /** The generation that introduced the species. */
  generation: IPokeApiResource;
  /** The experience growth rate category. */
  growth_rate: IPokeApiResource;
  /** The species habitat category. */
  habitat: IPokeApiResource;
  /** Whether the species has visible gender differences. */
  has_gender_differences: boolean;
  /** The upstream egg hatch counter. */
  hatch_counter: number;
  /** The upstream species ID. */
  id: number;
  /** Whether the species is classified as a baby Pokémon. */
  is_baby: boolean;
  /** Whether the species is classified as legendary. */
  is_legendary: boolean;
  /** Whether the species is classified as mythical. */
  is_mythical: boolean;
  /** The upstream species resource name. */
  name: string;
  /** Localized names used for display and search. */
  names: IPokeApiSpeciesName[];
  /** The upstream sort order. */
  order: number;
  /** Pal Park encounter data. */
  pal_park_encounters: IPokeApiSpeciesPalParkEncounter[];
  /** Entry numbers across regional indexes. */
  pokedex_numbers: IPokeApiSpeciesPokedexNumbers[];
  /** The Pokedex shape category. */
  shape: IPokeApiResource;
  /** References to the varieties and their default flag. */
  varieties: IPokeApiSpeciesVariety[];

  // Joins
  /** Pokémon documents joined from the varieties at query time. */
  pokemon?: IPokeApiPokemon[];
}

/** Builds a upstream species fixture from the shared model. */
export class ZPokeApiSpeciesBuilder {
  private _species: IPokeApiSpecies;

  /** Initializes a new instance of this object. */
  public constructor() {
    this.from(new ZSpeciesBuilder().build());
  }

  /**
   * Replaces the fixture using a shared model record and defaults for other upstream
   * fields.
   *
   * @param other -
   *        The species record to convert.
   * @returns
   *        This builder.
   */
  public from(other: IZSpecies) {
    this._species = {
      base_happiness: other.happiness,
      capture_rate: other.capture,
      color: ZPokeApiResource.empty(),
      egg_groups: [],
      evolution_chain: ZPokeApiResource.toResource(
        ZPokedexCollection.EvolutionChain,
        other.evolution,
      ),
      evolves_from_species: ZPokeApiResource.empty(),
      flavor_text_entries: [],
      form_descriptions: [],
      forms_switchable: true,
      gender_rate: 1,
      genera: [],
      generation: ZPokeApiResource.empty(),
      growth_rate: ZPokeApiResource.empty(),
      habitat: ZPokeApiResource.empty(),
      has_gender_differences: false,
      hatch_counter: 0,
      id: other.id,
      is_baby: false,
      is_legendary: false,
      is_mythical: false,
      name: other.slug,
      names: [
        {
          language: ZPokeApiResource.toResource(
            ZPokedexCollection.Language,
            "en",
          ),
          name: other.slug,
        },
      ],
      order: 0,
      pal_park_encounters: [],
      pokedex_numbers: [],
      shape: ZPokeApiResource.empty(),
      varieties: other.varieties.map((s) => ({
        is_default: other.main === s,
        pokemon: ZPokeApiResource.toResource(ZPokedexCollection.Pokemon, s),
      })),
    };
    return this;
  }

  /** Returns a shallow copy of the current upstream fixture. */
  public build() {
    return { ...this._species };
  }
}
