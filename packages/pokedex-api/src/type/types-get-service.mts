import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import type { IZDatabaseDocument } from "@zthun/dalmart-db";
import {
  ZDataRequestBuilder,
  ZFilterBinaryBuilder,
  ZFilterLogicBuilder,
} from "@zthun/helpful-query";
import type { IZType } from "@zthun/pokedex";

import type { IZConverter } from "../convert/converter.mjs";
import {
  ZDatabaseTokenDocument,
  ZPokedexCollection,
} from "../database/pokedex-database.mjs";
import type { IZResourceGetService } from "../resource/resource-service.mjs";
import { ZConvertToken } from "../resource/resource-tokens.mjs";
import type { IPokeApiType } from "./type.mjs";

/** Finds a type in MongoDB and converts the result for the API. */
@Injectable()
export class ZTypesGetService implements IZResourceGetService<IZType> {
  /**
   * Initializes a new instance of this object.
   *
   * @param _dal -
   *        The document database to query.
   * @param _converter -
   *        The converter for upstream documents.
   */
  public constructor(
    @Inject(ZDatabaseTokenDocument) private _dal: IZDatabaseDocument,
    @Inject(ZConvertToken)
    private _converter: IZConverter<IPokeApiType[], IZType[]>,
  ) {}

  /**
   * Finds a type in its collection.
   *
   * @param identification -
   *        The numeric ID or exact resource name.
   * @returns
   *        The matching API record.
   * @throws
   *        The promise rejects with NotFoundException if the resource is missing.
   */
  public async get(identification: string | number): Promise<IZType> {
    const nameFilter = new ZFilterBinaryBuilder()
      .subject("name")
      .equal()
      .value(identification)
      .build();
    const idFilter = new ZFilterBinaryBuilder()
      .subject("id")
      .equal()
      .value(+identification)
      .build();
    const filter = new ZFilterLogicBuilder()
      .or()
      .clause(idFilter)
      .clause(nameFilter)
      .build();
    const request = new ZDataRequestBuilder().filter(filter).build();

    const [type] = await this._dal.read<IPokeApiType>(
      ZPokedexCollection.Type,
      request,
    );

    if (type == null) {
      throw new NotFoundException(`Type, ${identification}, was not found.`);
    }

    const [result] = await this._converter.convert([type]);
    return result;
  }
}
