import { BadRequestException } from "@nestjs/common";
import type { IZFilter } from "@zthun/helpful-query";
import {
  isLogicFilter,
  ZOperatorBinary,
  ZOperatorCollection,
  ZOperatorLogic,
  ZOperatorUnary,
} from "@zthun/helpful-query";
import type { Expression, ExpressionBuilder, SqlBool } from "kysely";

import type { IZPokedexSchema } from "../database/pokedex-query.mjs";

const comparisons = {
  [ZOperatorBinary.LessThan]: "<",
  [ZOperatorBinary.LessThanEqualTo]: "<=",
  [ZOperatorBinary.GreaterThan]: ">",
  [ZOperatorBinary.GreaterThanEqualTo]: ">=",
} as const;

/** Builds a grouped predicate over the public type columns. */
export function typeFilter(
  eb: ExpressionBuilder<IZPokedexSchema, "pokedex_types">,
  filter: IZFilter,
): Expression<SqlBool> {
  if (isLogicFilter(filter)) {
    const clauses = filter.clauses.map((clause) => typeFilter(eb, clause));
    return filter.operator === ZOperatorLogic.Or
      ? eb.or(clauses)
      : eb.and(clauses);
  }

  const column = filter.subject.toLowerCase();
  if (column !== "id" && column !== "slug") {
    throw new BadRequestException(`Unsupported type filter: ${filter.subject}`);
  }

  switch (filter.operator) {
    case ZOperatorUnary.IsNull:
      return eb(column, "is", null);
    case ZOperatorUnary.IsNotNull:
      return eb(column, "is not", null);
    case ZOperatorCollection.In:
      return eb(column, "in", filter.values);
    case ZOperatorCollection.NotIn:
      return eb(column, "not in", filter.values);
    case ZOperatorBinary.Equal:
      return eb(column, filter.value == null ? "is" : "=", filter.value);
    case ZOperatorBinary.NotEqual:
      return eb(column, filter.value == null ? "is not" : "!=", filter.value);
    case ZOperatorBinary.Like:
    case ZOperatorBinary.StartsWith: {
      const position = eb.fn<number>("instr", [
        column,
        eb.val(String(filter.value)),
      ]);
      return filter.operator === ZOperatorBinary.Like
        ? eb(position, ">", 0)
        : eb(position, "=", 1);
    }
    case ZOperatorBinary.EndsWith: {
      const value = String(filter.value);
      if (!value) {
        return eb(column, "is not", null);
      }
      const suffix = eb.fn<string>("substr", [column, eb.val(-value.length)]);
      return eb(suffix, "=", value);
    }
    default:
      return eb(column, comparisons[filter.operator], filter.value);
  }
}
