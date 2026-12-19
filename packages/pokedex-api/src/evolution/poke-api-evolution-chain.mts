import type {
  IZEvolution,
  IZEvolutionNode,
  IZEvolutionTrigger,
} from "@zthun/pokedex";
import { ZEvolutionBuilder, ZGender } from "@zthun/pokedex";

import { ZPokedexCollection } from "../database/pokedex-database.mjs";
import type { IPokeApiResource } from "../resource/resource.mjs";
import { ZPokeApiResource } from "../resource/resource.mjs";

/** One set of upstream requirements for reaching an evolution stage. */
export interface IPokeApiEvolutionChainDetails {
  /** The upstream gender requirement code, when set. */
  gender: number | null;
  /** The held item requirement. */
  held_item: IPokeApiResource | null;
  /** The item-use requirement. */
  item: IPokeApiResource | null;
  /** The move that must be known. */
  known_move: IPokeApiResource | null;
  /** The type of a move that must be known. */
  known_move_type: IPokeApiResource | null;
  /** The required location. */
  location: IPokeApiResource | null;
  /** The minimum affection requirement. */
  min_affection: number | null;
  /** The minimum beauty requirement. */
  min_beauty: number | null;
  /** The minimum happiness requirement. */
  min_happiness: number | null;
  /** The minimum level requirement. */
  min_level: number | null;
  /** Whether overworld rain is required. */
  needs_overworld_rain: boolean;
  /** The required party species. */
  party_species: IPokeApiResource | null;
  /** The required party member type. */
  party_type: IPokeApiResource | null;
  /** The upstream Attack-to-Defense comparison code. */
  relative_physical_stats: number | null;
  /** The required time of day, or an empty string. */
  time_of_day: string;
  /** The species received in the required trade. */
  trade_species: IPokeApiResource | null;
  /** The action that initiates the evolution. */
  trigger: IPokeApiResource;
  /** Whether the device must be inverted. */
  turn_upside_down: boolean;
}

/** A stage of an upstream evolution tree and its possible successors. */
export interface IPokeApiEvolutionChainLink {
  /** Alternative sets of requirements for reaching this stage. */
  evolution_details: IPokeApiEvolutionChainDetails[];
  /** The possible next stages. */
  evolves_to: IPokeApiEvolutionChainLink[];
  /** Whether the species at this stage is classified as a baby Pokémon. */
  is_baby: boolean;
  /** The species at this stage. */
  species: IPokeApiResource;
}

/** Evolution chain document received from PokeAPI. */
export interface IPokeApiEvolutionChain {
  /** The upstream item associated with breeding a baby Pokémon. */
  baby_trigger_item: unknown;
  /** The first stage of the evolution tree. */
  chain: IPokeApiEvolutionChainLink;
  /** The upstream evolution chain ID. */
  id: number;
}

/** Builds a upstream evolution chain fixture from the shared model. */
export class ZPokeApiEvolutionChainBuilder {
  private _evolution: IPokeApiEvolutionChain;

  /** Initializes a new instance of this object. */
  public constructor() {
    this.from(new ZEvolutionBuilder().build());
  }

  /**
   * Replaces the fixture using a shared model record and defaults for other upstream
   * fields.
   *
   * @param other -
   *        The evolution chain record to convert.
   * @returns
   *        This builder.
   */
  public from(other: IZEvolution): this {
    const genders = Object.values(ZGender);

    const createApiEvolutionDetails = (
      node: IZEvolutionTrigger,
    ): IPokeApiEvolutionChainDetails => {
      const gender = node.gender ? genders.indexOf(node.gender) + 1 : null;
      const held_item = node.held
        ? ZPokeApiResource.toResource(ZPokedexCollection.Item, node.held)
        : null;
      const item = node.item
        ? ZPokeApiResource.toResource(ZPokedexCollection.Item, node.item)
        : null;
      const known_move = node.move
        ? ZPokeApiResource.toResource(ZPokedexCollection.Move, node.move)
        : null;
      const known_move_type = node.moveType
        ? ZPokeApiResource.toResource(ZPokedexCollection.Type, node.moveType)
        : null;
      const location = node.location
        ? ZPokeApiResource.toResource(
            ZPokedexCollection.Location,
            node.location,
          )
        : null;
      const min_affection = node.affection ?? null;
      const min_beauty = node.beauty ?? null;
      const min_happiness = node.happiness ?? null;
      const min_level = node.level ?? null;
      const needs_overworld_rain = node.rain;
      const party_species = node.partySpecies
        ? ZPokeApiResource.toResource(
            ZPokedexCollection.PokemonSpecies,
            node.partySpecies,
          )
        : null;
      const party_type = node.partyType
        ? ZPokeApiResource.toResource(ZPokedexCollection.Type, node.partyType)
        : null;
      const relative_physical_stats: number | null = node.stats ?? null;
      const time_of_day = node.time || "";
      const trade_species = node.trade
        ? ZPokeApiResource.toResource(
            ZPokedexCollection.PokemonSpecies,
            node.trade,
          )
        : null;
      const trigger = ZPokeApiResource.toResource(
        ZPokedexCollection.EvolutionTrigger,
        node.id,
        node.slug,
      );
      const turn_upside_down = node.turnUpsideDown;

      return {
        gender,
        held_item,
        item,
        known_move,
        known_move_type,
        location,
        min_affection,
        min_beauty,
        min_happiness,
        min_level,
        needs_overworld_rain,
        party_species,
        party_type,
        relative_physical_stats,
        time_of_day,
        trade_species,
        trigger,
        turn_upside_down,
      };
    };

    const createApiEvolutionChain = (
      node: IZEvolutionNode,
    ): IPokeApiEvolutionChainLink => ({
      evolution_details: node.triggers.map(createApiEvolutionDetails),
      evolves_to: node.next.map(createApiEvolutionChain),
      is_baby: false,
      species: ZPokeApiResource.toResource(
        ZPokedexCollection.PokemonSpecies,
        node.species,
      ),
    });

    this._evolution = {
      baby_trigger_item: null,
      chain: createApiEvolutionChain(other.head),
      id: other.id,
    };

    return this;
  }

  /** Returns a deep copy of the current upstream fixture. */
  public build() {
    return structuredClone(this._evolution);
  }
}
