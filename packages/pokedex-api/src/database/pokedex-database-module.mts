import { Module } from "@nestjs/common";
import { ZDatabaseOptionsBuilder } from "@zthun/dalmart-db";
import { ZDatabaseMongo } from "@zthun/dalmart-mongo";
import { ZDatabasePokedexii } from "@zthun/pokedex-db";
import { env } from "process";

import {
  ZDatabaseTokenDocument,
  ZDatabaseTokenRelational,
} from "./pokedex-database.mjs";

/** Provides the document and relational databases for the Pokedex API. */
@Module({
  providers: [
    {
      provide: ZDatabaseTokenDocument,
      useValue: new ZDatabaseMongo(
        new ZDatabaseOptionsBuilder()
          .database("pokedex")
          .url(env.DATABASE_URL || "mongodb://pokedex-mongo")
          .build(),
      ),
    },
    {
      provide: ZDatabaseTokenRelational,
      // eslint-disable-next-line @eslint-react/no-unnecessary-use-prefix
      useFactory: () => ZDatabasePokedexii.create(),
    },
  ],
  exports: [ZDatabaseTokenDocument, ZDatabaseTokenRelational],
})
export class ZPokedexDatabaseModule {}
