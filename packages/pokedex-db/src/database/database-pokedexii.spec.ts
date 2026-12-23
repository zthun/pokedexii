import { describe, expect, it } from "vitest";

import { ZDatabasePokedexii } from "./database-pokedexii.mjs";

describe("ZDatabasePokedexii", () => {
  const createTestTarget = () => ZDatabasePokedexii.create();

  it.each([
    "item_pockets",
    "item_categories",
    "items",
    "type_damages",
    "types",
    "evolution_triggers",
    "evolution_variables",
    "evolution_chains",
    "evolutions",
    "species",
    "abilities",
    "pokemon",
    "stats",
  ])("should populate %s", async (table) => {
    // Arrange.
    const target = await createTestTarget();
    const query = `SELECT * FROM pokedex_${table}`;
    const sql = await target.sql(query);

    // Act.
    const actual = await target.query(sql);

    // Assert.
    expect(actual.length).toBeGreaterThan(0);
  });
});
