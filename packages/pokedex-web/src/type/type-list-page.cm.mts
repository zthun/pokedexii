import { ZCircusComponentModel } from "@zthun/cirque";

import { ZResourceCardComponentModel } from "../resource/resource-card.cm.mjs";

/** Provides test access to the type effectiveness chart. */
export class ZTypeListPageComponentModel extends ZCircusComponentModel {
  public static readonly Selector = ".ZTypeListPage-root";

  public async chart() {
    await new ZResourceCardComponentModel(this.driver).load();
    const columns = await this.driver.query("thead th[scope=col]");
    const rows = await this.driver.query("tbody tr");
    return {
      defenders: await Promise.all(columns.map((column) => column.text())),
      attacks: await Promise.all(
        rows.map(async (row) => ({
          attacker: await (await row.select("th")).text(),
          damage: await Promise.all(
            (await row.query("td")).map((cell) => cell.text()),
          ),
        })),
      ),
    };
  }
}
