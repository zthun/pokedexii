import type { IZDataRequest, IZPage } from "@zthun/helpful-query";

/** Lists resources as paginated API records. */
export interface IZResourceListService<TProjection> {
  /**
   * Reads a page of resources.
   *
   * @param request -
   *        The pagination and search options.
   * @returns
   *        The matching records for the page and the total match count.
   */
  list(request: IZDataRequest): Promise<IZPage<TProjection>>;
}

/** Looks up a single resource for an API response. */
export interface IZResourceGetService<TProjection> {
  /**
   * Looks up one resource by its identifier.
   *
   * @param name -
   *        The resource name or numeric ID as a string, depending on the collection.
   * @returns
   *        The matching API record.
   * @throws
   *        The promise rejects with NotFoundException if the resource is missing.
   */
  get(name: string): Promise<TProjection>;
}
