import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import { ZChartComponentModel } from "@zthun/fashion-boutique";

import { ZResourceCardComponentModel } from "../resource/resource-card.cm.mjs";

/** Provides test access to the Pokémon stats card. */
export class ZPokemonStatsCardComponentModel extends ZCircusComponentModel {
  /** The CSS selector for the root of the Pokémon stats card. */
  public static readonly Selector = ".ZPokemonStatsCard-root";

  /** Reads the selected Pokémon resource name. */
  public pokemon(): Promise<string> {
    return this.driver.attribute("data-name", "missingno");
  }

  /** Wraps the same element as a resource card model. */
  public asResourceCard() {
    return new ZResourceCardComponentModel(this.driver);
  }

  /** Finds the Hit Points chart. */
  public async hp(): Promise<ZChartComponentModel> {
    return ZCircusBy.first(this.driver, ZChartComponentModel, "hp");
  }

  /** Finds the Attack chart. */
  public async attack(): Promise<ZChartComponentModel> {
    return ZCircusBy.first(this.driver, ZChartComponentModel, "attack");
  }

  /** Finds the Defense chart. */
  public async defense(): Promise<ZChartComponentModel> {
    return ZCircusBy.first(this.driver, ZChartComponentModel, "defense");
  }

  /** Finds the Special Attack chart. */
  public async specialAttack(): Promise<ZChartComponentModel> {
    return ZCircusBy.first(this.driver, ZChartComponentModel, "special-attack");
  }

  /** Finds the Special Defense chart. */
  public async specialDefense(): Promise<ZChartComponentModel> {
    return ZCircusBy.first(
      this.driver,
      ZChartComponentModel,
      "special-defense",
    );
  }

  /** Finds the Speed chart. */
  public async speed(): Promise<ZChartComponentModel> {
    return ZCircusBy.first(this.driver, ZChartComponentModel, "speed");
  }
}
