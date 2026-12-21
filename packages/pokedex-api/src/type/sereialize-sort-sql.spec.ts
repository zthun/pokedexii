import { ZSortBuilder } from "@zthun/helpful-query";
import { describe, expect, it } from "vitest";

import type { IZSortSqlOptions } from "./serialize-sort-sql.mjs";
import { ZSerializeSortSql } from "./serialize-sort-sql.mjs";

describe("SerializeSort", () => {
  const createTestTarget = (options?: IZSortSqlOptions) =>
    new ZSerializeSortSql(options);

  it("should return an empty string if there is nothing to order by", () => {
    // Arrange.
    const target = createTestTarget();

    // Act.
    const actual = target.serialize(null);

    // Assert.
    expect(actual).toEqual("");
  });

  it("should return an order by clause if the sort order is falsy, but the trailing has at least 1 item and is allowed", () => {
    // Arrange.
    const trailing = new ZSortBuilder().ascending("id").build();
    const target = createTestTarget({ trailing });
    const expected = "ORDER BY id ASC";

    // Act.
    const actual = target.serialize(undefined);

    // Assert.
    expect(actual).toEqual(expected);
  });

  it("should ignore empty subjects", () => {
    // Arrange.
    const target = createTestTarget();
    const candidate = new ZSortBuilder()
      .ascending()
      .descending("updated_at")
      .build();
    const expected = "ORDER BY updated_at DESC";

    // Act.
    const actual = target.serialize(candidate);

    // Assert.
    expect(actual).toEqual(expected);
  });

  it("should ignore orders which are not part of the allowlist", () => {
    // Arrange.
    const target = createTestTarget({ allowlist: ["created_at"] });
    const candidate = new ZSortBuilder()
      .ascending("created_by")
      .descending("created_at")
      .build();
    const expected = "ORDER BY created_at DESC";

    // Act.
    const actual = target.serialize(candidate);

    // Assert.
    expect(actual).toEqual(expected);
  });

  it("should return an order by clause of the requested sort order", () => {
    // Arrange.
    const target = createTestTarget();
    const candidate = new ZSortBuilder()
      .ascending("created_by")
      .descending("created_at")
      .build();
    const expected = "ORDER BY created_by ASC, created_at DESC";

    // Act.
    const actual = target.serialize(candidate);

    // Assert.
    expect(actual).toEqual(expected);
  });
});
