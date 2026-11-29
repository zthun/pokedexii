import { ZCircusComponentModel } from "@zthun/cirque";
import { ZType } from "@zthun/pokedex";

import { ZResourceCardComponentModel } from "../resource/resource-card.cm.mjs";

/** Provides test access to a type card. */
export class ZTypeCardComponentModel extends ZCircusComponentModel {
  /** The CSS selector for the root of a type card. */
  public static readonly Selector = ".ZTypeCard-root";

  /** Wraps the same element as a resource card model. */
  public asResourceCard(): ZResourceCardComponentModel {
    return new ZResourceCardComponentModel(this.driver);
  }

  /** Waits for the card to load and reads its type. */
  public async type(): Promise<ZType> {
    await this.asResourceCard().load();
    return this.driver.attribute("data-name", ZType.Unknown);
  }
}
