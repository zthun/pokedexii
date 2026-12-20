import { Inject, Injectable } from "@nestjs/common";
import type { IZDatabaseDocument } from "@zthun/dalmart-db";
import type { IZDataRequest, IZFilter, IZPage } from "@zthun/helpful-query";
import { ZDataRequestBuilder, ZPageBuilder } from "@zthun/helpful-query";
import type { IZEvolution } from "@zthun/pokedex";

import type { IZConverter } from "../convert/converter.mjs";
import {
  ZDatabaseTokenDocument,
  ZPokedexCollection,
} from "../database/pokedex-database.mjs";
import type { IZResourceListService } from "../resource/resource-service.mjs";
import { ZConvertToken, ZSearchToken } from "../resource/resource-tokens.mjs";
import type { IPokeApiEvolutionChain } from "./poke-api-evolution-chain.mjs";

/** Reads pages of evolution chains from MongoDB. */
@Injectable()
export class ZEvolutionsListService implements IZResourceListService<IZEvolution> {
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
    @Inject(ZDatabaseTokenDocument) private _dal: IZDatabaseDocument,
    @Inject(ZConvertToken)
    private _converter: IZConverter<IPokeApiEvolutionChain[], IZEvolution[]>,
    @Inject(ZSearchToken)
    private _search: IZConverter<string | undefined, IZFilter | undefined>,
  ) {}

  /**
   * Reads the requested page of evolution chains.
   *
   * @param request -
   *        The pagination, sorting, and search options.
   * @returns
   *        The converted records and the total match count.
   */
  public async list(request: IZDataRequest): Promise<IZPage<IZEvolution>> {
    const search = await this._search.convert(request.search);
    const req = new ZDataRequestBuilder().copy(request).filter(search).build();
    const count = await this._dal.count(
      ZPokedexCollection.EvolutionChain,
      req.filter,
    );
    const evolutions = await this._dal.read<IPokeApiEvolutionChain>(
      ZPokedexCollection.EvolutionChain,
      req,
    );
    const data = await this._converter.convert(evolutions);
    return new ZPageBuilder<IZEvolution>().data(data).count(count).build();
  }
}
