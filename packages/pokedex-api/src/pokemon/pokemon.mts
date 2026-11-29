import type { IZPokemon } from "@zthun/pokedex";
import { ZPokemonBuilder } from "@zthun/pokedex";

import { ZPokedexCollection } from "../database/pokedex-database.mjs";
import type { IPokeApiResource } from "../resource/resource.mjs";
import { ZPokeApiResource } from "../resource/resource.mjs";

interface IPokeApiPokemonAbility {
  is_hidden: boolean;
  slot: number;
  ability: IPokeApiResource;
}

interface IPokeApiPokemonGameIndex {
  game_index: number;
  version: IPokeApiResource;
}

interface IPokeApiPokemonHeldItemVersionDetails {
  rarity: number;
  version: IPokeApiResource;
}

interface IPokeApiPokemonHeldItem {
  version_details: IPokeApiPokemonHeldItemVersionDetails[];
  item: IPokeApiResource;
}

interface IPokeApiPokemonMovesVersionGroupDetails {
  level_learned_at: number;
  move_learn_method: IPokeApiResource;
}

interface IPokeApiPokemonMoves {
  version_group_details: IPokeApiPokemonMovesVersionGroupDetails[];
  move: IPokeApiResource;
}

interface IPokeApiPokemonSpriteFrames {
  back_default?: string | null;
  back_female?: string | null;
  back_shiny?: string | null;
  back_shiny_female?: string | null;
  front_default?: string | null;
  front_female?: string | null;
  front_shiny?: string | null;
  front_shiny_female?: string | null;
}

interface IPokeApiPokemonSprites extends IPokeApiPokemonSpriteFrames {
  other: {
    dream_world?: IPokeApiPokemonSpriteFrames;
    home?: IPokeApiPokemonSpriteFrames;
    "official-artwork"?: IPokeApiPokemonSpriteFrames;
  };
  // TODO:  The version stuff here is nuts.  I'm leaving that off for the time being.
}

interface IPokeApiPokemonStats {
  base_stat: number;
  effort: number;
  stat: IPokeApiResource;
}

interface IPokeApiPokemonTypes {
  slot: number;
  type: IPokeApiResource;
}

/** Pokémon variety document received from PokeAPI. */
export interface IPokeApiPokemon {
  /** Abilities and whether each one is hidden. */
  abilities: IPokeApiPokemonAbility[];
  /** The base experience associated with the variety. */
  base_experience: number;
  /** Form references for this variety. */
  forms: IPokeApiResource[];
  /** Game-specific indices and their versions. */
  game_indices: IPokeApiPokemonGameIndex[];
  /** Height in decimeters. */
  height: number;
  /** Items this variety can hold when encountered. */
  held_items: IPokeApiPokemonHeldItem[];
  /** The upstream Pokémon ID. */
  id: number;
  /** Whether this is the default variety. */
  is_default: boolean;
  /** The URL for encounter data. */
  location_area_encounters: string;
  /** Move references and learning details. */
  moves: IPokeApiPokemonMoves[];
  /** The upstream Pokémon resource name. */
  name: string;
  /** The upstream sort order. */
  order: number;
  /** The reference to the parent species. */
  species: IPokeApiResource;
  /** Sprite and official artwork URLs. */
  sprites: IPokeApiPokemonSprites;
  /** Base stats and effort yields. */
  stats: IPokeApiPokemonStats[];
  /** The types assigned to this variety. */
  types: IPokeApiPokemonTypes[];
  /** Weight in hectograms. */
  weight: number;
}

/** Builds a upstream Pokémon variety fixture from the shared model. */
export class ZPokeApiPokemonBuilder {
  private _pokemon: IPokeApiPokemon;

  /** Initializes a new instance of this object. */
  public constructor() {
    this.from(new ZPokemonBuilder().build());
  }

  /**
   * Replaces the fixture using a shared model record and defaults for other upstream
   * fields.
   *
   * @param other -
   *        The Pokémon variety record to convert.
   * @returns
   *        This builder.
   */
  public from(other: IZPokemon) {
    this._pokemon = {
      abilities: other.abilities.map((a, i) => ({
        ability: ZPokeApiResource.toResource(
          ZPokedexCollection.Pokemon,
          a.name,
          a.name,
        ),
        is_hidden: a.hidden,
        slot: i,
      })),
      base_experience: 1,
      forms: [],
      game_indices: [],
      height: other.height,
      held_items: [],
      id: other.id,
      is_default: true,
      location_area_encounters: "",
      moves: [],
      name: other.name,
      order: 1,
      species: ZPokeApiResource.toResource(
        ZPokedexCollection.PokemonSpecies,
        other.name,
      ),
      sprites: {
        other: {
          "official-artwork": {
            front_default: other.artwork,
          },
        },
      },
      stats: [
        {
          stat: ZPokeApiResource.toResource(ZPokedexCollection.Stat, "hp"),
          base_stat: other.stats.hp.base,
          effort: other.stats.hp.effort,
        },
        {
          stat: ZPokeApiResource.toResource(ZPokedexCollection.Stat, "attack"),
          base_stat: other.stats.attack.base,
          effort: other.stats.attack.effort,
        },
        {
          stat: ZPokeApiResource.toResource(ZPokedexCollection.Stat, "defense"),
          base_stat: other.stats.defense.base,
          effort: other.stats.defense.effort,
        },
        {
          stat: ZPokeApiResource.toResource(
            ZPokedexCollection.Stat,
            "special-attack",
          ),
          base_stat: other.stats.specialAttack.base,
          effort: other.stats.specialAttack.effort,
        },
        {
          stat: ZPokeApiResource.toResource(
            ZPokedexCollection.Stat,
            "special-defense",
          ),
          base_stat: other.stats.specialDefense.base,
          effort: other.stats.specialDefense.effort,
        },
        {
          stat: ZPokeApiResource.toResource(ZPokedexCollection.Stat, "speed"),
          base_stat: other.stats.speed.base,
          effort: other.stats.speed.effort,
        },
      ],
      types: other.types.map((t, i) => ({
        slot: i + 1,
        type: ZPokeApiResource.toResource(ZPokedexCollection.Type, t),
      })),
      weight: other.weight,
    };
    return this;
  }

  /** Returns a shallow copy of the current upstream fixture. */
  public build() {
    return { ...this._pokemon };
  }
}
