import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import { ZButtonComponentModel } from "@zthun/fashion-boutique";

import { ZTypeBadgeComponentModel } from "../type/type-badge.cm.mjs";

/**
 * Represents the component model for a Pokemon card.
 */
export class ZSpeciesCardComponentModel extends ZCircusComponentModel {
  /** The CSS selector for the root of a species card. */
  public static readonly Selector = ".ZSpeciesCard-root";

  /**
   * Gets the name of the pokemon.
   *
   * @returns
   *        The name of the pokemon.
   */
  public async name(): Promise<string> {
    return await this.driver.attribute("data-name", "missing_no");
  }

  /**
   * Gets the badge types on the card.
   *
   * @returns
   *        The badge types on the card.
   */
  public types(): Promise<ZTypeBadgeComponentModel[]> {
    return ZCircusBy.all(this.driver, ZTypeBadgeComponentModel);
  }

  /**
   * Gets the view button.
   *
   * @returns
   *        The view button.
   */
  public view(): Promise<ZButtonComponentModel> {
    return ZCircusBy.first(this.driver, ZButtonComponentModel, "view");
  }
}
