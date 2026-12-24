import type {
  IZDatabaseRelational,
  ZDatabaseParameter,
  ZDatabaseRow,
} from "@zthun/dalmart-db";
import type { ZType } from "@zthun/pokedex";
import type { IZPokedexDbType, IZPokedexDbTypeDamage } from "@zthun/pokedex-db";
import type { Compilable } from "kysely";
import {
  DummyDriver,
  Kysely,
  SqliteAdapter,
  SqliteIntrospector,
  SqliteQueryCompiler,
} from "kysely";

export interface IZPokedexSchema {
  pokedex_types: IZPokedexDbType & { slug: ZType };
  pokedex_type_damages: IZPokedexDbTypeDamage;
}

// cspell:words Kysely Introspector
// Kysely only compiles queries. Dalmart owns the populated SQLite connection.
export const pokedex = new Kysely<IZPokedexSchema>({
  dialect: {
    createAdapter: () => new SqliteAdapter(),
    createDriver: () => new DummyDriver(),
    createIntrospector: (db) => new SqliteIntrospector(db),
    createQueryCompiler: () => new SqliteQueryCompiler(),
  },
});

export async function queryPokedex<T extends ZDatabaseRow>(
  db: IZDatabaseRelational,
  query: Compilable<T>,
) {
  const { sql, parameters } = query.compile();
  const bindings = [...parameters] as ZDatabaseParameter[];
  return db.query<T>(await db.sql(sql), bindings);
}
