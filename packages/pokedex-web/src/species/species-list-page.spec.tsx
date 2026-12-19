import { ZCircusBy, ZCircusDestroy } from "@zthun/cirque";
import { ZCircusSetupRenderer } from "@zthun/cirque-du-react";
import { ZTestRouter } from "@zthun/fashion-boutique";
import {
  ZDataRequestBuilder,
  ZDataSearchFields,
  ZDataSourceStatic,
  ZDataSourceStaticOptionsBuilder,
  ZFilterBinaryBuilder,
} from "@zthun/helpful-query";
import type { IZPokemon, IZSpecies } from "@zthun/pokedex";
import { ZPokemonBuilder, ZSpeciesBuilder } from "@zthun/pokedex";
import type { MemoryHistory } from "history";
import { createMemoryHistory } from "history";
import type { Mocked } from "vitest";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { mock } from "vitest-mock-extended";

import { ZPokemonServiceContext } from "../pokemon/pokemon-service.mjs";
import type { IZResourceService } from "../resource/resource-service.mjs";
import { ZPokemonListPageComponentModel } from "./species-list-page.cm.mjs";
import { ZSpeciesListPage } from "./species-list-page.js";
import { ZSpeciesServiceContext } from "./species-service.mjs";

describe("ZSpeciesListPage", () => {
  let speciesService: Mocked<IZResourceService<IZSpecies>>;
  let pokemonService: Mocked<IZResourceService<IZPokemon>>;
  let bulbasaur: IZSpecies;
  let charmander: IZSpecies;
  let squirtle: IZSpecies;
  let pikachu: IZSpecies;
  let species: IZSpecies[];
  let history: MemoryHistory;
  let renderer: ZCircusSetupRenderer;

  afterEach(() => ZCircusDestroy.sequential(renderer));

  async function createTestTarget() {
    const element = (
      <ZTestRouter navigator={history} location={history.location}>
        <ZPokemonServiceContext value={pokemonService}>
          <ZSpeciesServiceContext value={speciesService}>
            <ZSpeciesListPage />
          </ZSpeciesServiceContext>
        </ZPokemonServiceContext>
      </ZTestRouter>
    );
    renderer = new ZCircusSetupRenderer(element);
    const driver = await renderer.setup();
    const target = await ZCircusBy.first(
      driver,
      ZPokemonListPageComponentModel,
    );

    const grid = await target.grid();
    const suspense = await grid.suspense();
    await suspense.load();
    return target;
  }

  beforeEach(() => {
    history = createMemoryHistory();

    bulbasaur = new ZSpeciesBuilder().bulbasaur().build();
    charmander = new ZSpeciesBuilder().charmander().build();
    squirtle = new ZSpeciesBuilder().squirtle().build();
    pikachu = new ZSpeciesBuilder().pikachu().build();
    species = [bulbasaur, charmander, squirtle, pikachu];

    const options = new ZDataSourceStaticOptionsBuilder<IZSpecies>()
      .search(new ZDataSearchFields(["slug"]))
      .build();
    const source = new ZDataSourceStatic(species, options);
    const pokemon = new ZDataSourceStatic(
      [
        new ZPokemonBuilder().bulbasaur().build(),
        new ZPokemonBuilder().squirtle().build(),
        new ZPokemonBuilder().charmander().build(),
        new ZPokemonBuilder().pikachu().build(),
      ],
      new ZDataSourceStaticOptionsBuilder<IZPokemon>()
        .search(new ZDataSearchFields(["slug"]))
        .build(),
    );

    speciesService = mock<IZResourceService<IZSpecies>>();
    speciesService.retrieve.mockImplementation((r) => source.retrieve(r));
    speciesService.count.mockImplementation((r) => source.count(r));
    speciesService.get.mockImplementation(async (s) => {
      const filter = new ZFilterBinaryBuilder()
        .subject("slug")
        .equal()
        .value(s)
        .build();
      const request = new ZDataRequestBuilder().filter(filter).size(1).build();
      const [result] = await source.retrieve(request);
      return result;
    });

    pokemonService = mock<IZResourceService<IZPokemon>>();
    pokemonService.get.mockImplementation(async (n) => {
      const filter = new ZFilterBinaryBuilder()
        .subject("slug")
        .equal()
        .value(n)
        .build();
      const request = new ZDataRequestBuilder().filter(filter).size(1).build();
      const [result] = await pokemon.retrieve(request);
      return result;
    });
  });

  it("should render the list of species on the first page", async () => {
    // Arrange.
    const target = await createTestTarget();

    // Act.
    const actual = await target.tiles();

    // Assert.
    expect(actual.length).toEqual(species.length);
  });

  it("should render named species tiles", async () => {
    // Arrange.
    const target = await createTestTarget();
    const expected = species.map((p) => p.slug);
    expected.sort();

    // Act.
    const tiles = await target.tiles();
    const actual = await Promise.all(tiles.map((tile) => tile.name()));
    actual.sort();

    // Assert.
    expect(actual).toEqual(expected);
  });

  it("should render species types", async () => {
    // Arrange.
    const expected = new ZPokemonBuilder().charmander().build().types;
    const target = await createTestTarget();
    const tile = await target.tile(charmander.slug);

    // Act
    const badges = await tile!.types();
    const actual = await Promise.all(badges.map((b) => b.type()));

    // Assert
    expect(actual).toEqual(expected);
  });

  it("should render the list of searched species", async () => {
    // Arrange.
    const target = await createTestTarget();
    const search = await target.search();

    // Act.
    await search?.keyboard(pikachu.slug);
    const tiles = await target.tiles();
    const actual = await target.tile(pikachu.slug);

    // Assert.
    expect(tiles.length).toEqual(1);
    expect(actual).toBeTruthy();
  });

  it("should navigate to the details page of a species when the navigation is clicked", async () => {
    // Arrange.
    const target = await createTestTarget();
    const tile = await target.tile(charmander.slug);

    // Act.
    await tile?.click();
    const actual = history.location.pathname;

    // Assert.
    expect(actual).toEqual(`/pokemon/${charmander.slug}`);
  });
});
