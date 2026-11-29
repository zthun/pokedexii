import { Controller, Get, Inject, Param, Query } from "@nestjs/common";
import { ApiParam, ApiTags } from "@nestjs/swagger";
import type { IZDataRequestQuery, IZPage } from "@zthun/helpful-query";
import { ZDataRequestBuilder } from "@zthun/helpful-query";
import type { IZType } from "@zthun/pokedex";

import type {
  IZResourceGetService,
  IZResourceListService,
} from "../resource/resource-service.mjs";
import { ZGetToken, ZListToken } from "../resource/resource-tokens.mjs";

/** Handles the HTTP endpoints for types. */
@ApiTags("Types")
@Controller("types")
export class ZTypesController {
  /**
   * Initializes a new instance of this object.
   *
   * @param _listService -
   *        The service that reads resource pages.
   * @param _getService -
   *        The service that finds individual resources.
   */
  public constructor(
    @Inject(ZListToken) private _listService: IZResourceListService<IZType>,
    @Inject(ZGetToken) private _getService: IZResourceGetService<IZType>,
  ) {}

  /**
   * Returns a page of types.
   *
   * @param query -
   *        The URL query parameters for pagination and search.
   * @returns
   *        The page of API records and the total match count.
   */
  @Get()
  public list(@Query() query: IZDataRequestQuery): Promise<IZPage<IZType>> {
    return this._listService.list(
      new ZDataRequestBuilder().query(query).build(),
    );
  }

  /**
   * Returns a single type record.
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
    description: "The id or name of the type",
  })
  @Get(":identification")
  public get(@Param("identification") identification: string): Promise<IZType> {
    return this._getService.get(identification);
  }
}
