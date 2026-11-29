import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import {
  ZNotFoundComponentModel,
  ZSuspenseComponentModel,
} from "@zthun/fashion-boutique";

import { ZEvolutionChainCardComponentModel } from "../evolution/evolution-chain-card.cm.mjs";
import { ZPokemonAttributesCardComponentModel } from "../pokemon/pokemon-attributes-card.cm.mjs";
import { ZPokemonStatsCardComponentModel } from "../pokemon/pokemon-stats-card.cm.mjs";
import { ZSpeciesVarietiesCardComponentModel } from "./species-varieties-card.cm.mjs";

/**
 * Represents the component model for the pokemon details page.
 */
export class ZSpeciesDetailsPageComponentModel extends ZCircusComponentModel {
  /** The CSS selector for the root of the species details page. */
  public static readonly Selector = ".ZSpeciesDetailsPage-root";

  /** Reads the species resource name. */
  public species(): Promise<string> {
    return this.driver.attribute("data-name", "missingno");
  }

  /** Finds the Pokémon attributes card. */
  public attributes(): Promise<ZPokemonAttributesCardComponentModel> {
    return ZCircusBy.first(this.driver, ZPokemonAttributesCardComponentModel);
  }

  /** Finds the Pokémon stats card. */
  public stats(): Promise<ZPokemonStatsCardComponentModel> {
    return ZCircusBy.first(this.driver, ZPokemonStatsCardComponentModel);
  }

  /** Finds the Pokémon varieties card. */
  public varieties(): Promise<ZSpeciesVarietiesCardComponentModel> {
    return ZCircusBy.first(this.driver, ZSpeciesVarietiesCardComponentModel);
  }

  /** Finds the evolution chain card. */
  public evolution(): Promise<ZEvolutionChainCardComponentModel> {
    return ZCircusBy.first(this.driver, ZEvolutionChainCardComponentModel);
  }

  /** Finds the not-found state, or returns null when absent. */
  public async notFound(): Promise<ZNotFoundComponentModel | null> {
    return ZCircusBy.optional(this.driver, ZNotFoundComponentModel);
  }

  /** Waits for the page’s loading indicator to disappear. */
  public async load(): Promise<void> {
    return this.driver.wait(() =>
      ZCircusBy.optional(this.driver, ZSuspenseComponentModel).then((o) => !o),
    );
  }
}
