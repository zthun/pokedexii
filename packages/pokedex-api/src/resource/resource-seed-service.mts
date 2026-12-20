import { Inject, Injectable, Logger } from "@nestjs/common";
import type { IZDatabaseDocument } from "@zthun/dalmart-db";
import { sleep } from "@zthun/helpful-fn";
import type { IZHttpService } from "@zthun/webigail-http";
import { ZHttpRequestBuilder } from "@zthun/webigail-http";
import { ZHttpServiceToken } from "@zthun/webigail-nest";
import { ZUrlBuilder } from "@zthun/webigail-url";

import {
  ZDatabaseTokenDocument,
  ZPokedexCollection,
} from "../database/pokedex-database.mjs";
import type { IPokeApiResource, IPokeApiResourcePage } from "./resource.mjs";
import { PokeApiUrl } from "./resource.mjs";

/** Nest injection token for the service that imports PokeAPI data. */
export const ZResourceSeedServiceToken = Symbol();

/** Imports resource documents into the local database. */
export interface IZResourceSeedService {
  /**
   * Populates an empty collection.
   *
   * @param collection -
   *        The collection name and corresponding PokeAPI endpoint.
   */
  populate(collection: string): Promise<void>;
  /** Attempts to populate every configured collection. */
  seed(): Promise<void>;
}

/** Downloads PokeAPI resources in batches and stores them in MongoDB. */
@Injectable()
export class ZResourceSeedService implements IZResourceSeedService {
  private readonly _logger = new Logger(ZResourceSeedService.name);

  /**
   * Initializes a new instance of this object.
   *
   * @param _dal -
   *        The database that stores the upstream documents.
   * @param _http -
   *        The HTTP client used for PokeAPI requests.
   */
  public constructor(
    @Inject(ZDatabaseTokenDocument) private _dal: IZDatabaseDocument,
    @Inject(ZHttpServiceToken) private _http: IZHttpService,
  ) {}

  /**
   * Builds the PokeAPI URL used to list a collection’s resource links.
   *
   * @param collection -
   *        The PokeAPI collection name.
   * @returns
   *        The collection URL with a limit of 10,000 links.
   */
  public static pageEndpoint(collection: string) {
    return new ZUrlBuilder()
      .parse(PokeApiUrl)
      .append(collection)
      .param("limit", "10000")
      .build();
  }

  private async _doWithRetry<T>(
    name: string,
    milliseconds: number,
    retries: number,
    fn: () => Promise<T>,
  ) {
    let error: any = null;

    for (let attempts = 1; attempts <= retries; ++attempts) {
      try {
        const result = await fn();
        return result;
      } catch (e) {
        this._logger.warn(
          `Attempt ${attempts} of retrieving ${name} failed.  Retrying...`,
        );
        error = e;
        await sleep(milliseconds * attempts);
      }
    }

    const msg = `Unable to retrieve ${name} after ${retries} attempts.  Last error was ${error.message}`;
    throw new Error(msg);
  }

  private async _readAvailableResources(
    collection: string,
    milliseconds: number,
    retries: number,
  ) {
    const url = ZResourceSeedService.pageEndpoint(collection);

    return this._doWithRetry(url, milliseconds, retries, async () => {
      const resourceListRequest = new ZHttpRequestBuilder()
        .url(url)
        .get()
        .timeout(10000)
        .build();
      const { data: page } =
        await this._http.request<IPokeApiResourcePage>(resourceListRequest);
      return page;
    });
  }

  private async _readResourceData(
    resource: IPokeApiResource,
    milliseconds: number,
    retries: number,
  ) {
    const { url } = resource;

    return this._doWithRetry(url, milliseconds, retries, async () => {
      const resourceRequest = new ZHttpRequestBuilder()
        .url(url)
        .get()
        .timeout(10000)
        .build();
      const { data } = await this._http.request<unknown>(resourceRequest);
      return data;
    });
  }

  /**
   * Imports a collection if it is empty and logs any import failure.
   *
   * @param collection -
   *        The collection name and corresponding PokeAPI endpoint.
   * @param size -
   *        The maximum number of resources fetched per batch. Defaults to 200.
   * @param milliseconds -
   *        The pause between batches and the base retry delay. Defaults to 1,000.
   * @param retries -
   *        The maximum number of attempts per HTTP request. Defaults to five.
   */
  public async populate(
    collection: string,
    size = 200,
    milliseconds = 1000,
    retries = 5,
  ) {
    this._logger.log(`Populating ${collection}`);

    try {
      const currentCount = await this._dal.count(collection);

      if (currentCount > 0) {
        this._logger.log(
          `Collection ${collection} already populated with ${currentCount} items.  Skipping`,
        );
        return;
      }

      const { count, results: resourceList } =
        await this._readAvailableResources(collection, milliseconds, retries);

      let resources: unknown[] = [];

      for (let i = 0; i < count; i += size) {
        const batch = resourceList.slice(i, i + size);
        const results = await Promise.all(
          batch.map((r) => this._readResourceData(r, milliseconds, retries)),
        );
        resources = resources.concat(results);
        await sleep(milliseconds);
      }

      const items = await this._dal.create(collection, resources);
      this._logger.log(`Populated ${collection} with ${items.length} items.`);
    } catch (e) {
      this._logger.error(e.message);
    }
  }

  /**
   * Visits each collection in order and populates empty collections.
   *
   * @param milliseconds -
   *        The batch delay and base retry delay in milliseconds. Defaults to 1,000.
   */
  public async seed(milliseconds = 1000): Promise<void> {
    const values = Object.values(ZPokedexCollection);
    this._logger.log("Seeding Pokedex Database");

    for (let i = 0; i < values.length; ++i) {
      const resource = values[i];
      await this.populate(resource, undefined, milliseconds, undefined);
    }

    this._logger.log("Seeding Completed");
  }
}
