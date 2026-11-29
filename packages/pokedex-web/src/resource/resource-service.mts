import type { IZDataRequest, IZDataSource, IZPage } from "@zthun/helpful-query";
import type { IZResource } from "@zthun/pokedex";
import type { IZHttpService } from "@zthun/webigail-http";
import { ZHttpRequestBuilder } from "@zthun/webigail-http";
import { ZUrlBuilder } from "@zthun/webigail-url";

/** Browser data source with paginated reads and individual resource lookups. */
export interface IZResourceService<
  T extends IZResource,
> extends IZDataSource<T> {
  /**
   * Fetches an individual resource.
   *
   * @param identification -
   *        The resource ID or exact name.
   * @returns
   *        The matching record. The promise rejects if the request fails.
   */
  get(identification: number | string): Promise<T>;
}

/** Fetches resources from the same-origin Pokedex API. */
export class ZResourceService<
  T extends IZResource,
> implements IZResourceService<T> {
  /**
   * Initializes a new instance of this object.
   *
   * @param _http -
   *        The HTTP client for API requests.
   * @param _name -
   *        The collection path under /api.
   */
  public constructor(
    private readonly _http: IZHttpService,
    private _name: string,
  ) {}

  /** Creates a URL builder for the current origin and this resource collection. */
  public api() {
    return new ZUrlBuilder().api(location).append(this._name);
  }

  /**
   * Creates a GET request builder with a 60-second timeout.
   *
   * @param url -
   *        The API URL to request.
   */
  public request(url: string) {
    return new ZHttpRequestBuilder().url(url).get().timeout(60000);
  }

  /**
   * Reads the total result count for a search.
   *
   * @param req -
   *        The data request whose search term is applied.
   * @returns
   *        The total match count. The promise rejects if the request fails.
   */
  public async count(req: IZDataRequest): Promise<number> {
    const url = this.api().page(1).size(1).search(req.search).build();
    const { data: page } = await this._http.request<IZPage<T>>(
      this.request(url).build(),
    );
    return page.count;
  }

  /**
   * Reads the records on the requested page.
   *
   * @param req -
   *        The page, page size, and search term.
   * @returns
   *        The records for the page. The promise rejects if the request fails.
   */
  public async retrieve(req: IZDataRequest): Promise<T[]> {
    const url = this.api()
      .page(req.page)
      .size(req.size)
      .search(req.search)
      .build();
    const { data: page } = await this._http.request<IZPage<T>>(
      this.request(url).build(),
    );
    return page.data;
  }

  /**
   * Fetches one record from the collection.
   *
   * @param identification -
   *        The resource ID or exact name.
   * @returns
   *        The matching record. The promise rejects if the request fails.
   */
  public async get(identification: number | string): Promise<T> {
    const url = this.api().append(String(identification)).build();
    const { data } = await this._http.request<T>(this.request(url).build());
    return data;
  }
}
