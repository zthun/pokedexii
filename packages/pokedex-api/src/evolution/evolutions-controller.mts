import { Controller, Get, Inject, Param, Query } from "@nestjs/common";
import { ApiParam, ApiTags } from "@nestjs/swagger";
import type { IZDataRequestQuery, IZPage } from "@zthun/helpful-query";
import { ZDataRequestBuilder } from "@zthun/helpful-query";
import type { IZEvolution } from "@zthun/pokedex";

import type {
  IZResourceGetService,
  IZResourceListService,
} from "../resource/resource-service.mjs";
import { ZGetToken, ZListToken } from "../resource/resource-tokens.mjs";

/** Handles the HTTP endpoints for evolution chains. */
@ApiTags("Evolutions")
@Controller("evolutions")
export class ZEvolutionsController {
  /**
   * Initializes a new instance of this object.
   *
   * @param _listService -
   *        The service that reads resource pages.
   * @param _getService -
   *        The service that finds individual resources.
   */
  public constructor(
    @Inject(ZListToken)
    private _listService: IZResourceListService<IZEvolution>,
    @Inject(ZGetToken) private _getService: IZResourceGetService<IZEvolution>,
  ) {}

  /**
   * Returns a page of evolution chains.
   *
   * @param query -
   *        The URL query parameters for pagination and search.
   * @returns
   *        The page of API records and the total match count.
   */
  @Get()
  public list(
    @Query() query: IZDataRequestQuery,
  ): Promise<IZPage<IZEvolution>> {
    return this._listService.list(
      new ZDataRequestBuilder().query(query).build(),
    );
  }

  /**
   * Returns a single evolution chain record.
   *
   * @param identification -
   *        The numeric evolution chain ID.
   * @returns
   *        The matching API record.
   * @throws
   *        The promise rejects with NotFoundException if the resource is missing.
   */
  @ApiParam({
    type: "number",
    name: "identification",
    description: "The id of the evolution",
  })
  @Get(":identification")
  public get(
    @Param("identification") identification: string,
  ): Promise<IZEvolution> {
    return this._getService.get(identification);
  }
}
