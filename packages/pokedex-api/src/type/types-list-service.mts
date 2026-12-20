import { Inject, Injectable } from "@nestjs/common";
import type { IZDatabaseDocument } from "@zthun/dalmart-db";
import type { IZDataRequest, IZFilter, IZPage } from "@zthun/helpful-query";
import {
  ZDataRequestBuilder,
  ZFilterCollectionBuilder,
  ZFilterLogicBuilder,
  ZFilterUnaryBuilder,
  ZPageBuilder,
} from "@zthun/helpful-query";
import type { IZType } from "@zthun/pokedex";
import { ZType } from "@zthun/pokedex";

import type { IZConverter } from "../convert/converter.mjs";
import {
  ZDatabaseTokenDocument,
  ZPokedexCollection,
} from "../database/pokedex-database.mjs";
import type { IZResourceListService } from "../resource/resource-service.mjs";
import { ZConvertToken, ZSearchToken } from "../resource/resource-tokens.mjs";
import type { IPokeApiType } from "./type.mjs";

/**
 * Reads pages of types from MongoDB. Excludes Unknown, Shadow, and Stellar from the
 * listing.
 */
@Injectable()
export class ZTypesListService implements IZResourceListService<IZType> {
  /**
   * Initializes a new instance of this object.
   *
   * @param _dal -
   *        The document database to query.
   * @param _converter -
   *        The converter for upstream documents.
   * @param _search -
   *        The converter for search terms.
   */
  public constructor(
    @Inject(ZDatabaseTokenDocument) private readonly _dal: IZDatabaseDocument,
    @Inject(ZConvertToken)
    private readonly _converter: IZConverter<IPokeApiType[], IZType[]>,
    @Inject(ZSearchToken)
    private readonly _search: IZConverter<
      string | undefined,
      IZFilter | undefined
    >,
  ) {}

  /**
   * Reads the requested page of types.
   *
   * @param request -
   *        The pagination, sorting, and search options.
   * @returns
   *        The converted records and the total match count.
   */
  public async list(request: IZDataRequest): Promise<IZPage<IZType>> {
    const truthy = new ZFilterUnaryBuilder()
      .subject("name")
      .isNotNull()
      .build();
    const search = await this._search.convert(request.search);
    const exclude = new ZFilterCollectionBuilder()
      .subject("name")
      .notIn()
      .value(ZType.Unknown)
      .value(ZType.Shadow)
      .value(ZType.Stellar)
      .build();
    const filter = new ZFilterLogicBuilder()
      .and()
      .clause(search || truthy)
      .clause(exclude)
      .build();
    const req = new ZDataRequestBuilder().copy(request).filter(filter).build();
    const count = await this._dal.count(ZPokedexCollection.Type, req.filter);
    const types = await this._dal.read<IPokeApiType>(
      ZPokedexCollection.Type,
      req,
    );
    const data = await this._converter.convert(types);
    return new ZPageBuilder<IZType>().data(data).count(count).build();
  }
}
