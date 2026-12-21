import {
  firstDefined,
  type IZSerialize,
  type ZOptional,
} from "@zthun/helpful-fn";
import type { IZSort } from "@zthun/helpful-query";
import { ZSortDirection } from "@zthun/helpful-query";

export interface IZSortSqlOptions {
  /**
   * A list of sort subjects that are accepted.
   *
   * If you pass a bad subject, then it will be
   * ignored.  Note that this list is case insensitive,
   * and empty subjects will always be denied.
   *
   * A falsy or empty list will whitelist everything
   * except empty subjects.
   */
  allowlist?: string[];

  /**
   * Adds trailing sort orders to fallback to given sorts.
   */
  trailing?: IZSort[];
}

/**
 * A serializer which translates an IZSort array to an ORDER BY clause in SQL.
 *
 * Note that even though a serialize option can return undefined, this will
 * return the empty string as the falsy equivalent, so you will always get
 * a string from this serializer.
 */
export class ZSerializeSortSql implements IZSerialize<IZSort[]> {
  private readonly _allowlist: Set<string>;

  /**
   * Initializes a new instance of this object.
   *
   * @param _options -
   *        Options for how to handle default sorts and allowlists.
   */
  public constructor(private readonly _options: IZSortSqlOptions = {}) {
    const { allowlist = [] } = _options;

    this._allowlist = new Set(allowlist.map((s) => s.toUpperCase()));
  }

  private _isSubjectWhitelisted(sort: IZSort) {
    const { subject } = sort;

    if (!subject) {
      return false;
    }

    return (
      this._allowlist.size === 0 || this._allowlist.has(subject.toUpperCase())
    );
  }

  private _dir({ direction }: IZSort): "DESC" | "ASC" {
    return direction === ZSortDirection.Descending ? "DESC" : "ASC";
  }

  public serialize(candidate: ZOptional<IZSort[]>): string {
    const { trailing = [] } = this._options;

    const order = firstDefined([], candidate)
      .concat(trailing)
      .filter((c) => this._isSubjectWhitelisted(c));

    if (!order.length) {
      return "";
    }

    const by = order.map((s) => `${s.subject} ${this._dir(s)}`).join(", ");
    return `ORDER BY ${by}`;
  }
}
