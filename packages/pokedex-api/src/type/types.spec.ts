import type { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import type { IZType } from "@zthun/pokedex";
import { ZTypeBuilder } from "@zthun/pokedex";
import { ZHttpCodeClient, ZHttpCodeSuccess } from "@zthun/webigail-http";
import { sortBy } from "lodash-es";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { ZTypesModule } from "./types-module.mjs";

describe("ZTypeApi", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      imports: [ZTypesModule],
    }).compile();
    app = module.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  const sortDamageFrom = (type: IZType) => ({
    ...type,
    doubleDamageFrom: sortBy(type.doubleDamageFrom),
    halfDamageFrom: sortBy(type.halfDamageFrom),
    noDamageFrom: sortBy(type.noDamageFrom),
  });

  describe("List", () => {
    it("should list only the 18 standard types in ID order", async () => {
      // Arrange.
      const target = request(app.getHttpServer());

      // Act.
      const actual = await target.get("/types");

      // Assert.
      expect(actual.status).toBe(ZHttpCodeSuccess.OK);
      expect(actual.body.data.map((type: IZType) => type.id)).toEqual(
        Array.from({ length: 18 }, (_, i) => i + 1),
      );
    });

    it("should keep the total count on the second page", async () => {
      // Arrange.
      const target = request(app.getHttpServer());

      // Act.
      const actual = await target.get("/types?page=2&size=2");

      // Assert.
      expect(actual.body).toMatchObject({
        count: 18,
        data: [{ slug: "flying" }, { slug: "poison" }],
      });
    });

    it("should sort by slug before paging", async () => {
      // Arrange.
      const target = request(app.getHttpServer());

      // Act.
      const actual = await target.get("/types?sort=desc(slug)&size=2");

      // Assert.
      expect(actual.body.data).toMatchObject([
        { slug: "water" },
        { slug: "steel" },
      ]);
    });

    it("should fall back to ID order for unsupported sort columns", async () => {
      // Arrange.
      const target = request(app.getHttpServer());

      // Act.
      const actual = await target.get("/types?sort=desc(name)&size=2");

      // Assert.
      expect(actual.body.data).toMatchObject([{ id: 1 }, { id: 2 }]);
    });

    it("should accept mixed-case sort columns", async () => {
      // Arrange.
      const target = request(app.getHttpServer());

      // Act.
      const actual = await target.get("/types?sort=desc(Id)&size=2");

      // Assert.
      expect(actual.body.data).toMatchObject([{ id: 18 }, { id: 17 }]);
    });

    it("should count nested filter matches before paging", async () => {
      // Arrange.
      const target = request(app.getHttpServer());
      const filter = 'and(gt(id, 9), or(in(id, 1, 10), eq(slug, "water")))';

      // Act.
      const actual = await target
        .get("/types")
        .query({ filter, page: 2, size: 1 });

      // Assert.
      expect(actual.body).toMatchObject({
        count: 2,
        data: [{ slug: "water" }],
      });
    });

    it("should include standard types matching either search or filter", async () => {
      // Arrange.
      const target = request(app.getHttpServer());
      const filter = 'in(slug, "fire", "stellar")';

      // Act.
      const actual = await target
        .get("/types")
        .query({ search: "wat", filter });

      // Assert.
      expect(actual.body).toMatchObject({
        count: 2,
        data: [{ slug: "fire" }, { slug: "water" }],
      });
    });

    // cspell:words gteq lteq
    it.each([
      'and(sw(slug, "fi"), ew(slug, "re"))',
      "and(is-not-null(id), neq(slug, null), gteq(id, 10), lteq(id, 11), not-in(id, 11))",
    ])("should match only Fire for %s", async (filter) => {
      // Arrange.
      const target = request(app.getHttpServer());

      // Act.
      const actual = await target.get("/types").query({ filter });

      // Assert.
      expect(actual.body).toMatchObject({ count: 1, data: [{ slug: "fire" }] });
    });

    it("should reject unknown filter columns", async () => {
      // Arrange.
      const target = request(app.getHttpServer());

      // Act.
      const actual = await target
        .get("/types")
        .query({ filter: 'eq(name, "fire")' });

      // Assert.
      expect(actual.status).toBe(ZHttpCodeClient.BadRequest);
    });

    it.each(["11", "water", "wat"])(
      "should find Water by %s with all matchups",
      async (search) => {
        // Arrange.
        const target = request(app.getHttpServer());
        const water = new ZTypeBuilder().water().build();

        // Act.
        const actual = await target.get("/types").query({ search });

        // Assert.
        expect(actual.body.count).toBe(1);
        expect(actual.body.data.map(sortDamageFrom)).toEqual([
          sortDamageFrom(water),
        ]);
      },
    );

    it("should return no rows when the slug casing differs", async () => {
      // Arrange.
      const target = request(app.getHttpServer());

      // Act.
      const actual = await target.get("/types").query({ search: "FIRE" });

      // Assert.
      expect(actual.body).toMatchObject({ count: 0, data: [] });
    });

    it("should preserve the filtered count beyond the last page", async () => {
      // Arrange.
      const target = request(app.getHttpServer());

      // Act.
      const actual = await target.get("/types?search=water&size=1&page=2");

      // Assert.
      expect(actual.body).toMatchObject({ count: 1, data: [] });
    });
  });

  describe("Get", () => {
    it.each(["10", "fire"])("should retrieve Fire by %s", async (id) => {
      // Arrange.
      const target = request(app.getHttpServer());
      const fire = new ZTypeBuilder().fire().build();

      // Act.
      const actual = await target.get(`/types/${id}`);

      // Assert.
      expect(actual.status).toBe(ZHttpCodeSuccess.OK);
      expect(sortDamageFrom(actual.body)).toMatchObject(sortDamageFrom(fire));
    });

    it("should distinguish offensive and defensive immunities", async () => {
      // Arrange.
      const target = request(app.getHttpServer());

      // Act.
      const actual = await target.get("/types/ground");

      // Assert.
      expect(actual.body).toMatchObject({
        noDamageFrom: ["electric"],
        noDamageTo: ["flying"],
      });
    });

    it("should retrieve unlisted types without matchups", async () => {
      // Arrange.
      const target = request(app.getHttpServer());

      // Act.
      const actual = await target.get("/types/stellar");

      // Assert.
      expect(actual.body).toMatchObject({
        slug: "stellar",
        doubleDamageFrom: [],
        doubleDamageTo: [],
      });
    });

    it("should return not found for a partial slug", async () => {
      // Arrange.
      const target = request(app.getHttpServer());

      // Act.
      const actual = await target.get("/types/wat");

      // Assert.
      expect(actual.status).toBe(ZHttpCodeClient.NotFound);
    });
  });
});
