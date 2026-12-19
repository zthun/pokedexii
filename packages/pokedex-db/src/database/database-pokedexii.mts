import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

import type { IZDatabaseRelational } from "@zthun/dalmart-db";
import { ZDatabaseSqlite } from "@zthun/dalmart-sqlite";

export class ZDatabasePokedexii {
  public static async create(): Promise<IZDatabaseRelational> {
    const db = new ZDatabaseSqlite();

    async function populate(name: string) {
      const dirname = import.meta.dirname;
      const path = resolve(dirname, `../scripts/${name}.sql`);

      const sql = await readFile(path, "utf-8");
      await db.exec(sql);
    }

    await populate("items");
    await populate("evolution");
    await populate("pokemon");
    await populate("species");

    return db;
  }
}
