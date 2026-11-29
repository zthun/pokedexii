import type { IZCircusDriver } from "@zthun/cirque";
import { ZCircusComponentModel } from "@zthun/cirque";
import { ZType } from "@zthun/pokedex";

/** Provides test access to a type badge. */
export class ZTypeBadgeComponentModel extends ZCircusComponentModel {
  /** The CSS selector for the root of a type badge. */
  public static readonly Selector = ".ZTypeBadge-root";

  /** Finds the badge’s suffix element. */
  public suffix(): Promise<IZCircusDriver> {
    return this.driver.select(".ZTypeBadge-suffix");
  }

  /** Reads the displayed type, defaulting to Unknown. */
  public type(): Promise<ZType> {
    return this.driver.attribute("data-name", ZType.Unknown);
  }
}
