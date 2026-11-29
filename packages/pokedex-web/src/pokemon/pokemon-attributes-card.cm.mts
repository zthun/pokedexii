import type { IZCircusDriver } from "@zthun/cirque";
import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import type { ZType } from "@zthun/pokedex";
import { kebabCase } from "lodash-es";

import { ZResourceCardComponentModel } from "../resource/resource-card.cm.mjs";
import { ZTypeBadgeComponentModel } from "../type/type-badge.cm.mjs";

/**
 * Represents the component model for the pokemon details page.
 */
export class ZPokemonAttributesCardComponentModel extends ZCircusComponentModel {
  /** The CSS selector for the root of the Pokémon attributes card. */
  public static readonly Selector = ".ZPokemonAttributesCard-root";

  /** Reads the selected Pokémon resource name. */
  public pokemon(): Promise<string> {
    return this.driver.attribute("data-name", "missingno");
  }

  /** Wraps the same element as a resource card model. */
  public asResourceCard(): ZResourceCardComponentModel {
    return new ZResourceCardComponentModel(this.driver);
  }

  /** Reads the displayed height, including its unit. */
  public async height(): Promise<string> {
    return (await this.driver.select(".ZPokemonAttributesCard-height")).text();
  }

  /** Reads the displayed weight, including its unit. */
  public async weight(): Promise<string> {
    return (await this.driver.select(".ZPokemonAttributesCard-weight")).text();
  }

  /** Finds the selected Pokémon’s type badges. */
  public async types(): Promise<ZTypeBadgeComponentModel[]> {
    const group = await this.driver.select(".ZPokemonAttributesCard-types");
    return ZCircusBy.all(group, ZTypeBadgeComponentModel);
  }

  private async _weaknesses(): Promise<IZCircusDriver> {
    return this.driver.select(".ZPokemonAttributesCard-weaknesses");
  }

  /** Finds the badges for incoming damaging types. */
  public async weaknesses(): Promise<ZTypeBadgeComponentModel[]> {
    const group = await this._weaknesses();
    return ZCircusBy.all(group, ZTypeBadgeComponentModel);
  }

  /**
   * Finds the weakness badge for an attacking type.
   *
   * @param type -
   *        The attacking type to look up.
   * @returns
   *        The matching badge, or null if absent.
   */
  public async weakness(type: ZType): Promise<ZTypeBadgeComponentModel | null> {
    const group = await this._weaknesses();
    return ZCircusBy.optional(group, ZTypeBadgeComponentModel, type);
  }

  /** Reads the displayed ability names in kebab case. */
  public async abilities(): Promise<string[]> {
    const group = await this.driver.query(".ZPokemonAttributesCard-ability");
    const abilities = await Promise.all(group.map((a) => a.text()));
    return abilities
      .map((f) => f.replace("(Hidden)", "").trim())
      .map((a) => kebabCase(a));
  }

  /**
   * Checks for the quadruple-damage indicator on a weakness badge.
   *
   * @param type -
   *        The attacking type to check.
   * @returns
   *        True when the badge shows quadruple damage.
   */
  public async has4xDamage(type: ZType): Promise<boolean> {
    const weakness = await this.weakness(type);
    const suffix = await weakness?.suffix();
    const found = await suffix?.peek(".ZTypeBadges-4x-damage");
    return !!found;
  }
}
