import type { IZLocalizedString } from "./localized-string.mjs";

/**
 * Identifies a Pokedex resource by its numeric ID and name.
 */
export interface IZResource {
  /**
   * The numeric identifier within the resource collection.
   */
  id: number;

  /**
   * The resource slug, such as `bulbasaur`.
   *
   * This is also unique within a collection.
   */
  slug: string;

  /**
   * The resource name.
   */
  name?: IZLocalizedString;
}
