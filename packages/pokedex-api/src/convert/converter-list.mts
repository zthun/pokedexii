import type { IZConverter } from "./converter.mjs";

/** Applies a converter to every element and preserves the input order. */
export class ZConverterList<TFrom, TTo> implements IZConverter<TFrom[], TTo[]> {
  /**
   * Initializes a new instance of this object.
   *
   * @param _converter -
   *        The converter to call for each element.
   */
  public constructor(private _converter: IZConverter<TFrom, TTo>) {}

  /**
   * Converts the elements concurrently.
   *
   * @param from -
   *        The values to convert.
   * @returns
   *        The converted values in input order. The promise rejects if a conversion
   *        fails.
   */
  public convert(from: TFrom[]): Promise<TTo[]> {
    return Promise.all(from.map((f) => this._converter.convert(f)));
  }
}
