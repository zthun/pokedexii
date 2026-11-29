import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import { ZGridViewComponentModel } from "@zthun/fashion-boutique";
import type { ZType } from "@zthun/pokedex";

import { ZTypeCardComponentModel } from "./type-card.cm.mjs";

/** Provides test access to the type list page. */
export class ZTypeListPageComponentModel extends ZCircusComponentModel {
  /** The CSS selector for the root of the type list page. */
  public static readonly Selector = ".ZTypeListPage-root";

  /** Wraps the list as a grid view model. */
  public grid(): Promise<ZGridViewComponentModel> {
    return Promise.resolve(new ZGridViewComponentModel(this.driver));
  }

  /** Finds the rendered type cards. */
  public async cards(): Promise<ZTypeCardComponentModel[]> {
    return ZCircusBy.all(this.driver, ZTypeCardComponentModel);
  }

  /**
   * Finds the card for the given type.
   *
   * @param type -
   *        The type to look up.
   * @returns
   *        The matching card, or null if absent.
   */
  public async card(type: ZType): Promise<ZTypeCardComponentModel | null> {
    return ZCircusBy.optional(this.driver, ZTypeCardComponentModel, type);
  }
}
