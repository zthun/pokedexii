import { Module } from "@nestjs/common";

import { ZPokedexDatabaseModule } from "../database/pokedex-database-module.mjs";
import { ZGetToken, ZListToken } from "../resource/resource-tokens.mjs";
import { ZTypesController } from "./types-controller.mjs";
import { ZTypesGetService } from "./types-get-service.mjs";
import { ZTypesListService } from "./types-list-service.mjs";

/** Registers the HTTP routes and data providers for types. */
@Module({
  imports: [ZPokedexDatabaseModule],
  controllers: [ZTypesController],
  providers: [
    {
      provide: ZListToken,
      useClass: ZTypesListService,
    },
    {
      provide: ZGetToken,
      useClass: ZTypesGetService,
    },
  ],
})
export class ZTypesModule {}
