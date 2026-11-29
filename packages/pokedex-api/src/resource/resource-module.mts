import { Module } from "@nestjs/common";
import { ZHttpModule } from "@zthun/webigail-nest";

import { ZPokedexDatabaseModule } from "../database/pokedex-database-module.mjs";
import {
  ZResourceSeedService,
  ZResourceSeedServiceToken,
} from "./resource-seed-service.mjs";

/** Provides the HTTP client and database seeder used to import PokeAPI resources. */
@Module({
  imports: [ZHttpModule, ZPokedexDatabaseModule],
  providers: [
    {
      provide: ZResourceSeedServiceToken,
      useClass: ZResourceSeedService,
    },
    ZResourceSeedService,
  ],
  exports: [ZResourceSeedServiceToken, ZResourceSeedService],
})
export class ZResourceModule {}
