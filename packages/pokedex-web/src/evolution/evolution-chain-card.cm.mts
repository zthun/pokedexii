import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";

import { ZResourceCardComponentModel } from "../resource/resource-card.cm.mjs";
import { ZEvolutionNodeListComponentModel } from "./evolution-node-list.cm.mjs";

/** Provides test access to the evolution chain card. */
export class ZEvolutionChainCardComponentModel extends ZCircusComponentModel {
  /** The CSS selector for the root of the evolution chain card. */
  public static readonly Selector = ".ZEvolutionChainCard-root";

  /** Wraps the same element as a resource card model. */
  public asResourceCard(): ZResourceCardComponentModel {
    return new ZResourceCardComponentModel(this.driver);
  }

  /** Finds the rendered evolution stages. */
  public nodes(): Promise<ZEvolutionNodeListComponentModel[]> {
    return ZCircusBy.all(this.driver, ZEvolutionNodeListComponentModel);
  }
}
