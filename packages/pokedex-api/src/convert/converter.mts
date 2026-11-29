/** Converts one representation of a value into another. */
export interface IZConverter<TFrom, TTo> {
  /**
   * Converts an input to the target representation.
   *
   * @param from -
   *        The value to convert.
   * @returns
   *        A promise that resolves to the converted value or rejects if conversion
   *        fails.
   */
  convert(from: TFrom): Promise<TTo>;
}
