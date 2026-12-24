import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import type { IZDatabaseRelational } from "@zthun/dalmart-db";
import type { IZType } from "@zthun/pokedex";

import { ZDatabaseTokenRelational } from "../database/pokedex-database.mjs";
import { pokedex, queryPokedex } from "../database/pokedex-query.mjs";
import type { IZResourceGetService } from "../resource/resource-service.mjs";
import { withTypeDamage } from "./type.mjs";

/** Looks up any type by ID or exact slug, including unlisted types. */
@Injectable()
export class ZTypesGetService implements IZResourceGetService<IZType> {
  public constructor(
    @Inject(ZDatabaseTokenRelational)
    private readonly _db: IZDatabaseRelational<unknown>,
  ) {}

  public async get(id: string | number): Promise<IZType> {
    const query = pokedex
      .selectFrom("pokedex_types")
      .select(["id", "slug"])
      .where((eb) =>
        eb.or([
          eb(eb.ref("id").$castTo<string | number>(), "=", id),
          eb(eb.ref("slug").$castTo<string>(), "=", String(id)),
        ]),
      );
    const rows = await queryPokedex(this._db, query);

    const [type] = await withTypeDamage(this._db, rows);

    if (!type) {
      throw new NotFoundException(`Type, ${id}, was not found.`);
    }

    return type;
  }
}
