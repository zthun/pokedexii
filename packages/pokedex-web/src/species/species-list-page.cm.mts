import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import {
  ZGridViewComponentModel,
  ZTextComponentModel,
} from "@zthun/fashion-boutique";

import { ZSpeciesTileComponentModel } from "./species-tile.cm.mjs";

/**
 * Represents the component model for the pokedex list page.
 */
export class ZPokemonListPageComponentModel extends ZCircusComponentModel {
  /** The CSS selector for the root of the species list page. */
  public static readonly Selector = ".ZSpeciesListPage-root";

  /**
   * Returns the search text box.
   *
   * @returns
   *        The search text box.
   */
  public search(): Promise<ZTextComponentModel> {
    return ZCircusBy.first(this.driver, ZTextComponentModel, "search");
  }

  /**
   * Returns the root grid that contains the search and pagination.
   *
   * @returns
   *        The root grid view.
   */
  public grid(): Promise<ZGridViewComponentModel> {
    return ZCircusBy.first(this.driver, ZGridViewComponentModel);
  }

  /** Returns all species tiles on the current page. */
  public async tiles(): Promise<ZSpeciesTileComponentModel[]> {
    const grid = await this.grid();
    return ZCircusBy.all(grid.driver, ZSpeciesTileComponentModel);
  }

  /** Finds the tile for a named species. */
  public async tile(name: string): Promise<ZSpeciesTileComponentModel | null> {
    const grid = await this.grid();
    return ZCircusBy.optional(grid.driver, ZSpeciesTileComponentModel, name);
  }
}
