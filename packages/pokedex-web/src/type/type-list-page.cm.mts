import { ZCircusComponentModel } from "@zthun/cirque";

import { ZResourceCardComponentModel } from "../resource/resource-card.cm.mjs";

/** Provides test access to the type effectiveness chart. */
export class ZTypeListPageComponentModel extends ZCircusComponentModel {
  public static readonly Selector = ".ZTypeListPage-root";

  public async card(): Promise<ZResourceCardComponentModel> {
    return Promise.resolve(new ZResourceCardComponentModel(this.driver));
  }

  public async load() {
    const card = await this.card();
    await card.load();
  }

  public async chart() {
    const columns = await this.driver.query("thead th[scope=col]");
    const rows = await this.driver.query("tbody tr");

    const defenders = columns.map((c) => c.attribute("data-defender"));

    const attacks = rows.map(async (row) => {
      const _attacker = await row.select("th");
      const attacker = await _attacker.attribute("data-attacker");

      const _damages = await row.query("td");
      const damage = _damages.map((c) => c.text());

      return {
        attacker,
        damage: await Promise.all(damage),
      };
    });

    return {
      defenders: await Promise.all(defenders),
      attacks: await Promise.all(attacks),
    };
  }
}
