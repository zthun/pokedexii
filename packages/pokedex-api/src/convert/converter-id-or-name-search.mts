import type { IZFilter } from "@zthun/helpful-query";
import {
  ZFilterBinaryBuilder,
  ZFilterLogicBuilder,
} from "@zthun/helpful-query";

import type { IZConverter } from "./converter.mjs";

/** Builds a database filter that matches a numeric ID or a name pattern. */
export class ZConverterIdOrNameSearch implements IZConverter<
  string | undefined | null,
  IZFilter | undefined
> {
  /**
   * Initializes a new instance of this object.
   *
   * @param _subjectId -
   *        The database field for the numeric ID. Defaults to id.
   * @param _subjectName -
   *        The database field for the name. Defaults to name.
   */
  public constructor(
    private readonly _subjectId = "id",
    private readonly _subjectName = "name",
  ) {}

  /**
   * Builds the ID-or-name filter for a search string.
   *
   * @param search -
   *        The numeric ID or name pattern to match.
   * @returns
   *        The filter, or undefined for an empty search.
   */
  convert(search: string): Promise<IZFilter | undefined> {
    if (!search) {
      return Promise.resolve(undefined);
    }

    const idFilter = new ZFilterBinaryBuilder()
      .subject(this._subjectId)
      .equal()
      .value(+search)
      .build();
    const nameFilter = new ZFilterBinaryBuilder()
      .subject(this._subjectName)
      .like()
      .value(`.*${search}.*`)
      .build();
    return Promise.resolve(
      new ZFilterLogicBuilder()
        .or()
        .clause(idFilter)
        .clause(nameFilter)
        .build(),
    );
  }
}
