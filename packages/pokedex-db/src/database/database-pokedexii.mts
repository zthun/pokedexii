import { createReadStream } from "node:fs";
import { createRequire } from "node:module";

import type { IZDatabaseRelational } from "@zthun/dalmart-db";
import { ZDatabaseSqlite } from "@zthun/dalmart-sqlite";

const scripts = createRequire(import.meta.url);

export class ZDatabasePokedexii {
  public static async create(): Promise<IZDatabaseRelational> {
    const db = new ZDatabaseSqlite();

    async function populate(name: string) {
      const path = scripts.resolve(`#scripts/${name}`);
      const sql = createReadStream(path, "utf-8");
      await db.exec(sql);
    }

    await populate("item_pockets");
    await populate("item_categories");
    await populate("items");

    await populate("types");
    await populate("type_damages");

    await populate("evolution_triggers");
    await populate("evolution_variables");
    await populate("evolution_chains");
    await populate("species");
    await populate("evolutions");

    await populate("abilities");
    await populate("pokemon");
    await populate("stats");

    return db;
  }
}
