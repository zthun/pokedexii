import { Controller, Get, Inject, Param, Query } from "@nestjs/common";
import { ApiParam, ApiTags } from "@nestjs/swagger";
import type { IZDataRequestQuery, IZPage } from "@zthun/helpful-query";
import { ZDataRequestBuilder } from "@zthun/helpful-query";
import type { IZPokemon } from "@zthun/pokedex";

import type {
  IZResourceGetService,
  IZResourceListService,
} from "../resource/resource-service.mjs";
import { ZGetToken, ZListToken } from "../resource/resource-tokens.mjs";

/** Handles the HTTP endpoints for Pokémon varieties. */
@ApiTags("Pokemon")
@Controller("pokemon")
export class ZPokemonController {
  /**
   * Initializes a new instance of this object.
   *
   * @param _listService -
   *        The service that reads resource pages.
   * @param _getService -
   *        The service that finds individual resources.
   */
  public constructor(
    @Inject(ZListToken) private _listService: IZResourceListService<IZPokemon>,
    @Inject(ZGetToken) private _getService: IZResourceGetService<IZPokemon>,
  ) {}

  /**
   * Returns a page of Pokémon varieties.
   *
   * @param query -
   *        The URL query parameters for pagination and search.
   * @returns
   *        The page of API records and the total match count.
   */
  @Get()
  public list(@Query() query: IZDataRequestQuery): Promise<IZPage<IZPokemon>> {
    return this._listService.list(
      new ZDataRequestBuilder().query(query).build(),
    );
  }

  /**
   * Returns a single Pokémon variety record.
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
    description: "The id or name of the pokemon",
  })
  @Get(":identification")
  public get(
    @Param("identification") identification: string,
  ): Promise<IZPokemon> {
    return this._getService.get(identification);
  }
}
