import { Inject, Injectable } from "@nestjs/common";
import type { IZDatabaseRelational } from "@zthun/dalmart-db";
import type { IZDataRequest, IZPage } from "@zthun/helpful-query";
import { ZPageBuilder, ZSortDirection } from "@zthun/helpful-query";
import type { IZType } from "@zthun/pokedex";
import { IZPokedexDbType } from "@zthun/pokedex-db";

import { ZDatabaseTokenRelational } from "../database/pokedex-database.mjs";
import type { IZResourceListService } from "../resource/resource-service.mjs";
import { withTypeDamage } from "./type.mjs";

/** Lists standard battle types, excluding Unknown, Shadow, and Stellar. */
@Injectable()
export class ZTypesListService implements IZResourceListService<IZType> {
  public constructor(
    @Inject(ZDatabaseTokenRelational)
    private readonly _db: IZDatabaseRelational,
  ) {}

  public async list(request: IZDataRequest): Promise<IZPage<IZType>> {
    const order: string[] = [];
    for (const { subject, direction } of request.sort ?? []) {
      const column = subject === "name" ? "slug" : subject;
      if (column === "id" || column === "slug") {
        const dir = direction === ZSortDirection.Descending ? "DESC" : "ASC";
        order.push(`${column} ${dir}`);
      }
    }
    order.push("id");

    const search = request.search ?? "";
    const rows = await this._db.query<IZPokedexDbType>(
      `SELECT id, slug FROM pokedex_types
       WHERE slug NOT IN ('unknown', 'shadow', 'stellar')
         AND (id = ? OR instr(slug, lower(?)) > 0)
       ORDER BY ${order.join(", ")}`,
      [search, search],
    );

    // At most 18 rows match. Count before paging, then load only the page's matchups.
    const size = request.size && request.size > 0 ? request.size : rows.length;
    const offset = (Math.max(1, request.page ?? 1) - 1) * size;
    const data = await withTypeDamage(
      this._db,
      rows.slice(offset, offset + size),
    );

    return new ZPageBuilder<IZType>().data(data).count(rows.length).build();
  }
}
