import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import {
  ZBubbleComponentModel,
  ZSuspenseComponentModel,
} from "@zthun/fashion-boutique";

/** Provides test access to an evolution node bubble. */
export class ZEvolutionNodeBubbleComponentModel extends ZCircusComponentModel {
  /** The CSS selector for the root of an evolution node bubble. */
  public static readonly Selector = ".ZEvolutionNodeBubble-root";

  /** Reads the species resource name. */
  public species(): Promise<string> {
    return this.driver.attribute("data-species", "missingno");
  }

  /** Finds the artwork bubble. */
  public async bubble(): Promise<ZBubbleComponentModel> {
    return ZCircusBy.first(this.driver, ZBubbleComponentModel);
  }

  /** Reads the displayed species label. */
  public async name(): Promise<string> {
    const parent = await this.driver.select(".ZEvolutionNodeBubble-name");
    return parent.text();
  }

  /** Waits for the artwork loading indicator to disappear. */
  public async load(): Promise<void> {
    return this.driver.wait(() =>
      ZCircusBy.optional(this.driver, ZSuspenseComponentModel).then((c) => !c),
    );
  }
}
