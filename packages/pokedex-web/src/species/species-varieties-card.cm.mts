import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import { ZButtonComponentModel } from "@zthun/fashion-boutique";

import { ZResourceCardComponentModel } from "../resource/resource-card.cm.mjs";

/** Provides test access to the species varieties card. */
export class ZSpeciesVarietiesCardComponentModel extends ZCircusComponentModel {
  /** The CSS selector for the root of the species varieties card. */
  public static readonly Selector = ".ZSpeciesVarietiesCard-root";

  /** Reads the species resource name. */
  public species(): Promise<string> {
    return this.driver.attribute("data-name", "missingno");
  }

  /** Reads the selected variety resource name. */
  public variety(): Promise<string> {
    return this.driver.attribute("data-variety", "missingno");
  }

  /** Wraps the same element as a resource card model. */
  public asResourceCard(): ZResourceCardComponentModel {
    return new ZResourceCardComponentModel(this.driver);
  }

  /** Finds the button for the next variety. */
  public next(): Promise<ZButtonComponentModel> {
    return ZCircusBy.first(this.driver, ZButtonComponentModel, "next");
  }

  /** Finds the button for the previous variety. */
  public previous(): Promise<ZButtonComponentModel> {
    return ZCircusBy.first(this.driver, ZButtonComponentModel, "previous");
  }
}
