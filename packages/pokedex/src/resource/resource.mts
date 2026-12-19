/**
 * Identifies a Pokedex resource by its numeric ID and name.
 *
 * @typeParam N -
 *        The allowed names for the resource.
 * @typeParam I -
 *        The allowed numeric IDs for the resource.
 */
export interface IZResource<
  N extends string = string,
  I extends number = number,
> {
  /**
   * The numeric identifier within the resource collection.
   */
  id: I;
  /**
   * The resource slug, such as `bulbasaur`.
   */
  slug: N;
}
