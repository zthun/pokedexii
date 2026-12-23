import { Inject, Injectable } from "@nestjs/common";
import type { IZDatabaseRelational } from "@zthun/dalmart-db";
import { firstDefined } from "@zthun/helpful-fn";
import type { IZDataRequest, IZPage } from "@zthun/helpful-query";
import { ZPageBuilder, ZSortBuilder } from "@zthun/helpful-query";
import type { IZType } from "@zthun/pokedex";
import { IZPokedexDbType } from "@zthun/pokedex-db";

import { ZDatabaseTokenRelational } from "../database/pokedex-database.mjs";
import type { IZResourceListService } from "../resource/resource-service.mjs";
import { ZSerializeSortSql } from "./serialize-sort-sql.mjs";
import { withTypeDamage } from "./type.mjs";

/** Lists standard battle types, excluding Unknown, Shadow, and Stellar. */
@Injectable()
export class ZTypesListService implements IZResourceListService<IZType> {
  public constructor(
    @Inject(ZDatabaseTokenRelational)
    private readonly _db: IZDatabaseRelational,
  ) {}

  public async list(request: IZDataRequest): Promise<IZPage<IZType>> {
    const search = firstDefined("", request.search);
    // Only a limited number of types exists, so 1000 is more than enough
    // for decades of future games.
    const page = Math.max(1, firstDefined(1, request?.page));
    const size = firstDefined(1000, request.size);

    const trailing = new ZSortBuilder().ascending("id").build();
    const allowlist = ["id", "slug"];
    const serializeSort = new ZSerializeSortSql({ allowlist, trailing });
    const order = serializeSort.serialize(request?.sort);

    const select = "SELECT id, slug";
    const from = "FROM pokedex_types";
    const limit = `LIMIT ${size}`;
    const offset = `OFFSET ${(page - 1) * size}`;
    const where = `WHERE slug NOT IN ('unknown', 'shadow', 'stellar') AND (id = ? OR instr(slug, ?) > 0)`;

    type T = IZPokedexDbType;
    let query = `${select} ${from} ${where} ${order} ${limit} ${offset}`;
    let sql = await this._db.sql(query);
    const rows = await this._db.query<T>(sql, [search, search]);
    query = `SELECT count(id) as count ${from} ${where}`;
    sql = await this._db.sql(query);
    const [aggregate] = await this._db.query(sql, [search, search]);

    // At most 18 rows match. Count before paging, then load only the page's matchups.
    const data = await withTypeDamage(this._db, rows);

    return new ZPageBuilder<IZType>().data(data).count(aggregate.count).build();
  }
}
