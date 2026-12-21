import type { ZPokedexDbLocalizedValue } from "./db-localized-value.mjs";

export interface IZPokedexDbResource extends ZPokedexDbLocalizedValue<"name"> {
  id: number;
  slug: string;
}
