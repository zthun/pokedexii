import { firstDefined } from "@zthun/helpful-fn";
import { last, split, trim, trimEnd } from "lodash-es";

import type { ZPokedexCollection } from "../database/pokedex-database.mjs";

/** The base URL for PokeAPI v2 resource requests. */
export const PokeApiUrl = "https://pokeapi.co/api/v2";

/** A reference to a PokeAPI resource. */
export interface IPokeApiResource {
  /** The URL of the referenced resource. */
  url: string;
  /** The resource name, when supplied. */
  name?: string;
}

/** A PokeAPI list response containing references to resources. */
export interface IPokeApiResourcePage {
  /** The total number of resources in the collection. */
  count: number;
  /** The next page URL, when available. */
  next?: string | null;
  /** The previous page URL, when available. */
  previous?: string | null;
  /** The resource references on this page. */
  results: IPokeApiResource[];
}

/** Converts between PokeAPI resource references, URLs, and fixture pages. */
export abstract class ZPokeApiResource {
  /**
   * Parses the last path segment of a resource URL as a number.
   *
   * @param resource -
   *        A reference with a numeric ID at the end of its URL.
   * @returns
   *        The parsed ID, or NaN if the final segment is nonnumeric.
   */
  public static findId(resource: IPokeApiResource): number {
    let { url } = resource;
    url = trim(trimEnd(url, "/"));
    return +firstDefined("0", last(split(url, "/")));
  }

  /**
   * Wraps resource references in a single page.
   *
   * @param resources -
   *        The references to expose as results.
   * @returns
   *        A page whose count equals the number of references.
   */
  public static toPage(resources: IPokeApiResource[]) {
    return {
      count: resources.length,
      next: null,
      previous: null,
      results: resources,
    };
  }

  /**
   * Creates a reference with a PokeAPI resource URL.
   *
   * @param collection -
   *        The collection that contains the resource.
   * @param id -
   *        The ID or slug to append to the collection URL.
   * @param name -
   *        The reference name. Defaults to the ID converted to a string.
   * @returns
   *        The resource URL and name.
   */
  public static toResource(
    collection: ZPokedexCollection,
    id: number | string,
    name?: string,
  ): Required<IPokeApiResource> {
    return {
      url: `${PokeApiUrl}/${collection}/${id}`,
      name: name || String(id),
    };
  }

  /** Creates a placeholder reference with an empty URL. */
  public static empty(): IPokeApiResource {
    return { url: "" };
  }
}
