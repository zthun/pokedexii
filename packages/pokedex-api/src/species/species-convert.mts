import { Injectable } from "@nestjs/common";
import { firstDefined } from "@zthun/helpful-fn";
import type { IZSpecies, ZType } from "@zthun/pokedex";
import { ZSpeciesBuilder } from "@zthun/pokedex";
import { first } from "lodash-es";

import type { IZConverter } from "../convert/converter.mjs";
import { ZPokeApiResource } from "../resource/resource.mjs";
import type { IPokeApiSpecies } from "./species.mjs";

/** Projects an upstream species and its joined varieties into the API model. */
@Injectable()
export class ZSpeciesConverter implements IZConverter<
  IPokeApiSpecies,
  IZSpecies
> {
  /**
   * Converts a species and derives its artwork and types from the default variety.
   *
   * @param species -
   *        The upstream species document, optionally joined with Pokémon records.
   * @returns
   *        The converted species record.
   */
  public convert(species: IPokeApiSpecies): Promise<IZSpecies> {
    const evolution = ZPokeApiResource.findId(species.evolution_chain);

    let builder = new ZSpeciesBuilder()
      .happiness(species.base_happiness)
      .id(species.id)
      .capture(species.capture_rate)
      .name(species.name)
      .evolution(evolution);

    species.varieties.forEach((v) => {
      builder = builder.variety(v.pokemon.name!, v.is_default);
    });

    // The main is required and expected.
    const [main] = species.varieties.filter((p) => p.is_default);
    const pokemon = first(
      species.pokemon?.filter((p) => p.name === main.pokemon.name),
    )!;

    const official = pokemon?.sprites?.other["official-artwork"];
    const artwork = firstDefined(
      "",
      official?.front_default,
      official?.front_female,
      official?.front_shiny,
      official?.front_shiny_female,
    );
    const types = pokemon?.types.map((t) => t.type.name as ZType);
    const pm = builder.artwork(artwork).types(types).build();
    return Promise.resolve(pm);
  }
}
