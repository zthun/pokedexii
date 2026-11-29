import { Controller, Get, Inject, Param, Query } from "@nestjs/common";
import { ApiParam, ApiTags } from "@nestjs/swagger";
import type { IZDataRequestQuery, IZPage } from "@zthun/helpful-query";
import { ZDataRequestBuilder } from "@zthun/helpful-query";
import type { IZSpecies } from "@zthun/pokedex";

import type {
  IZResourceGetService,
  IZResourceListService,
} from "../resource/resource-service.mjs";
import { ZGetToken, ZListToken } from "../resource/resource-tokens.mjs";

/** Handles the HTTP endpoints for species. */
@ApiTags("Species")
@Controller("species")
export class ZSpeciesController {
  /**
   * Initializes a new instance of this object.
   *
   * @param _listService -
   *        The service that reads resource pages.
   * @param _getService -
   *        The service that finds individual resources.
   */
  public constructor(
    @Inject(ZListToken) private _listService: IZResourceListService<IZSpecies>,
    @Inject(ZGetToken) private _getService: IZResourceGetService<IZSpecies>,
  ) {}

  /**
   * Returns a page of species.
   *
   * @param query -
   *        The URL query parameters for pagination and search.
   * @returns
   *        The page of API records and the total match count.
   */
  @Get()
  public list(@Query() query: IZDataRequestQuery): Promise<IZPage<IZSpecies>> {
    return this._listService.list(
      new ZDataRequestBuilder().query(query).build(),
    );
  }

  /**
   * Returns a single species record.
   *
   * @param identification -
   *        The numeric ID or exact resource name.
   * @returns
   *        The matching API record.
   * @throws
   *        The promise rejects with NotFoundException if the resource is missing.
   */
  @ApiParam({
    type: "string",
    name: "identification",
    description: "The id or name of the species",
  })
  @Get(":identification")
  public get(
    @Param("identification") identification: string,
  ): Promise<IZSpecies> {
    return this._getService.get(identification);
  }
}
