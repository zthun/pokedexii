import type { IZDatabaseRelational, ZDatabaseRow } from "@zthun/dalmart-db";
import type { IZType, ZType } from "@zthun/pokedex";
import { ZTypeBuilder } from "@zthun/pokedex";
import type { IZPokedexDbType } from "@zthun/pokedex-db";

import { ZPokedexCollection } from "../database/pokedex-database.mjs";
import type { IPokeApiResource } from "../resource/resource.mjs";
import { ZPokeApiResource } from "../resource/resource.mjs";

interface IPokeApiTypeName {
  language: IPokeApiResource;
  name: string;
}

interface IPokeApiTypeGameIndex {
  game_index: number;
  generation: IPokeApiResource;
}

interface IPokeApiTypeDamageRelation {
  double_damage_from: IPokeApiResource[];
  double_damage_to: IPokeApiResource[];
  half_damage_from: IPokeApiResource[];
  half_damage_to: IPokeApiResource[];
  no_damage_from: IPokeApiResource[];
  no_damage_to: IPokeApiResource[];
}

interface IPokeApiPastDamageRelation {
  damage_relations: IPokeApiTypeDamageRelation;
  generation: IPokeApiResource;
}

interface IPokeApiTypePokemon {
  pokemon: IPokeApiResource;
  slot: number;
}

/** Type document received from PokeAPI. */
export interface IPokeApiType {
  /** The current offensive and defensive damage relations. */
  damage_relations: IPokeApiTypeDamageRelation;
  /** Game indices by generation. */
  game_indices: IPokeApiTypeGameIndex[];
  /** The generation that introduced the type. */
  generation: IPokeApiResource;
  /** The upstream type ID. */
  id: number;
  /** The historical damage class for the type. */
  move_damage_class: IPokeApiResource;
  /** Move references for this type. */
  moves: IPokeApiResource[];
  /** The upstream type resource name. */
  name: string;
  /** Localized names for the type. */
  names: IPokeApiTypeName[];
  /** Earlier damage relations grouped by generation. */
  past_damage_relations: IPokeApiPastDamageRelation[];
  /** Pokémon references and their type slots. */
  pokemon: IPokeApiTypePokemon[];
}

/** Builds a upstream type fixture from the shared model. */
export class ZPokeApiTypeBuilder {
  private _type: IPokeApiType;

  /** Initializes a new instance of this object. */
  public constructor() {
    this.from(new ZTypeBuilder().build());
  }

  /**
   * Replaces the fixture using a shared model record and defaults for other upstream
   * fields.
   *
   * @param type -
   *        The type record to convert.
   * @returns
   *        This builder.
   */
  public from(type: IZType): this {
    this._type = {
      damage_relations: {
        double_damage_from: type.doubleDamageFrom.map((d) =>
          ZPokeApiResource.toResource(ZPokedexCollection.Type, d),
        ),
        double_damage_to: type.doubleDamageTo.map((d) =>
          ZPokeApiResource.toResource(ZPokedexCollection.Type, d),
        ),
        half_damage_from: type.halfDamageFrom.map((d) =>
          ZPokeApiResource.toResource(ZPokedexCollection.Type, d),
        ),
        half_damage_to: type.halfDamageTo.map((d) =>
          ZPokeApiResource.toResource(ZPokedexCollection.Type, d),
        ),
        no_damage_from: type.noDamageFrom.map((d) =>
          ZPokeApiResource.toResource(ZPokedexCollection.Type, d),
        ),
        no_damage_to: type.noDamageTo.map((d) =>
          ZPokeApiResource.toResource(ZPokedexCollection.Type, d),
        ),
      },
      game_indices: [],
      generation: { name: "", url: "" },
      id: type.id,
      move_damage_class: { name: "", url: "" },
      moves: [],
      name: type.slug,
      names: [],
      past_damage_relations: [],
      pokemon: [],
    };
    return this;
  }

  /** Returns a deep copy of the current upstream fixture. */
  public build() {
    return structuredClone(this._type);
  }
}

/** Load both directions together, including opponents outside the requested page. */
export async function withTypeDamage(
  db: IZDatabaseRelational,
  rows: IZPokedexDbType[],
): Promise<IZType[]> {
  if (!rows.length) {
    return [];
  }

  const types = new Map<ZType, IZType>();

  for (const row of rows) {
    const { id } = row;
    const slug = row.slug as ZType;

    types.set(slug, new ZTypeBuilder().id(id).name(slug).build());
  }

  const query = `
     WITH selected AS (SELECT value FROM json_each(?))
     SELECT 
        a.slug AS attacker_slug, 
        d.slug AS defender_slug, 
        m.damage_factor AS damage_factor
     FROM pokedex_type_damages m
        JOIN pokedex_types a ON a.id = m.attacker_id
        JOIN pokedex_types d ON d.id = m.defender_id
     WHERE m.damage_factor <> 100
        AND (
          m.attacker_id IN selected OR 
          m.defender_id IN selected
        )`;
  const sql = await db.sql(query);
  const params = [JSON.stringify(rows.map((row) => row.id))];
  const damage = await db.query<ZDatabaseRow>(sql, params);

  for (const { attacker_slug, defender_slug, damage_factor } of damage) {
    const from = types.get(attacker_slug);
    const to = types.get(defender_slug);

    switch (damage_factor) {
      case 200:
        from?.doubleDamageTo.push(defender_slug);
        to?.doubleDamageFrom.push(attacker_slug);
        break;
      case 50:
        from?.halfDamageTo.push(defender_slug);
        to?.halfDamageFrom.push(attacker_slug);
        break;
      case 0:
        from?.noDamageTo.push(defender_slug);
        to?.noDamageFrom.push(attacker_slug);
        break;
    }
  }

  return [...types.values()];
}
