import {
  ZCircusActBuilder,
  ZCircusBy,
  ZCircusComponentModel,
} from "@zthun/cirque";

import { ZTypeBadgeComponentModel } from "../type/type-badge.cm.mjs";

/** Provides test access to a species tile. */
export class ZSpeciesTileComponentModel extends ZCircusComponentModel {
  public static readonly Selector = ".ZSpeciesTile-root";

  public name(): Promise<string> {
    return this.driver.attribute("data-name", "missing_no");
  }

  public types(): Promise<ZTypeBadgeComponentModel[]> {
    return ZCircusBy.all(this.driver, ZTypeBadgeComponentModel);
  }

  public async click(): Promise<void> {
    const act = new ZCircusActBuilder().click().build();
    await this.driver.perform(act);
  }
}
