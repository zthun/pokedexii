import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import { ZCarouselComponentModel } from "@zthun/fashion-boutique";

import { ZEvolutionNodeBubbleComponentModel } from "./evolution-node-bubble.cm.mjs";

/** Provides test access to an evolution stage and its branch selector. */
export class ZEvolutionNodeListComponentModel extends ZCircusComponentModel {
  /** The CSS selector for the root of an evolution stage and its branch selector. */
  public static readonly Selector = ".ZEvolutionNodeList-root";

  /** Wraps the stage as a carousel model. */
  public carousel(): Promise<ZCarouselComponentModel> {
    return Promise.resolve(new ZCarouselComponentModel(this.driver));
  }

  /** Finds the currently displayed evolution node. */
  public current(): Promise<ZEvolutionNodeBubbleComponentModel> {
    return ZCircusBy.first(this.driver, ZEvolutionNodeBubbleComponentModel);
  }
}
