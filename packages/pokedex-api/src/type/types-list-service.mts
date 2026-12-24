import { Inject, Injectable } from "@nestjs/common";
import type { IZDatabaseRelational } from "@zthun/dalmart-db";
import type { IZDataRequest, IZPage } from "@zthun/helpful-query";
import {
  ZFilterBinaryBuilder,
  ZFilterLogicBuilder,
  ZPageBuilder,
  ZSortDirection,
} from "@zthun/helpful-query";
import type { IZType } from "@zthun/pokedex";
import { ZType } from "@zthun/pokedex";

import { ZDatabaseTokenRelational } from "../database/pokedex-database.mjs";
import { pokedex, queryPokedex } from "../database/pokedex-query.mjs";
import type { IZResourceListService } from "../resource/resource-service.mjs";
import { withTypeDamage } from "./type.mjs";
import { typeFilter } from "./types-filter.mjs";

/** Lists standard battle types, excluding Unknown, Shadow, and Stellar. */
@Injectable()
export class ZTypesListService implements IZResourceListService<IZType> {
  public constructor(
    @Inject(ZDatabaseTokenRelational)
    private readonly _db: IZDatabaseRelational,
  ) {}

  public async list({
    search,
    page = 1,
    size = Infinity,
    filter,
    sort,
  }: IZDataRequest): Promise<IZPage<IZType>> {
    if (search) {
      const matches = new ZFilterLogicBuilder()
        .or()
        .clause(
          new ZFilterBinaryBuilder()
            .subject("id")
            .equal()
            .value(search)
            .build(),
        )
        .clause(
          new ZFilterBinaryBuilder()
            .subject("slug")
            .like()
            .value(search)
            .build(),
        );

      if (filter) {
        matches.clause(filter);
      }

      filter = matches.build();
    }

    let filtered = pokedex
      .selectFrom("pokedex_types")
      .where("slug", "not in", [ZType.Unknown, ZType.Shadow, ZType.Stellar]);

    if (filter) {
      filtered = filtered.where((eb) => typeFilter(eb, filter));
    }

    let query = filtered.select(["id", "slug"]);

    if (Number.isFinite(size)) {
      query = query.limit(size).offset((page - 1) * size);
    }

    for (const { subject, direction } of sort ?? []) {
      const column = subject?.toLowerCase();
      if (column === "id" || column === "slug") {
        const order = direction === ZSortDirection.Descending ? "desc" : "asc";
        query = query.orderBy(column, order);
      }
    }

    query = query.orderBy("id");

    const rows = await queryPokedex(this._db, query);

    // At most 18 rows match. Count before paging, then load only the page's matchups.
    const [aggregate] = await queryPokedex(
      this._db,
      filtered.select((eb) => eb.fn.count<number>("id").as("count")),
    );

    const data = await withTypeDamage(this._db, rows);

    return new ZPageBuilder<IZType>().data(data).count(aggregate.count).build();
  }
}
