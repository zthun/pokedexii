import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import type { IZDatabaseRelational } from "@zthun/dalmart-db";
import type { IZType } from "@zthun/pokedex";
import { IZPokedexDbType } from "@zthun/pokedex-db";

import { ZDatabaseTokenRelational } from "../database/pokedex-database.mjs";
import type { IZResourceGetService } from "../resource/resource-service.mjs";
import { withTypeDamage } from "./type.mjs";

/** Looks up any type by ID or exact slug, including unlisted types. */
@Injectable()
export class ZTypesGetService implements IZResourceGetService<IZType> {
  public constructor(
    @Inject(ZDatabaseTokenRelational)
    private readonly _db: IZDatabaseRelational,
  ) {}

  public async get(identification: string | number): Promise<IZType> {
    const rows = await this._db.query<IZPokedexDbType>(
      `SELECT id, slug FROM pokedex_types WHERE id = ? OR slug = ?`,
      [identification, identification],
    );

    const [type] = await withTypeDamage(this._db, rows);

    if (!type) {
      throw new NotFoundException(`Type, ${identification}, was not found.`);
    }
    return type;
  }
}
