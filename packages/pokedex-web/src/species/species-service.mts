import { useAsyncState } from "@zthun/helpful-react";
import type { IZSpecies } from "@zthun/pokedex";
import { ZSpeciesBuilder } from "@zthun/pokedex";
import { ZHttpService } from "@zthun/webigail-http";
import { createContext, use } from "react";

import type { IZResourceService } from "../resource/resource-service.mjs";
import { ZResourceService } from "../resource/resource-service.mjs";

function createSpeciesService(): IZResourceService<IZSpecies> {
  return new ZResourceService<IZSpecies>(new ZHttpService(), "species");
}

/** React context for overriding the species data source. */
export const ZSpeciesServiceContext = createContext(createSpeciesService());

/** Returns the species data source from React context. */
export function useSpeciesService() {
  return use(ZSpeciesServiceContext);
}

/**
 * Returns the async state of a species request.
 *
 * @param name -
 *        The resource name. An empty value yields a placeholder record.
 */
export function useSpecies(name: string | null | undefined) {
  const service = useSpeciesService();
  return useAsyncState(
    () =>
      name ? service.get(name) : Promise.resolve(new ZSpeciesBuilder().build()),
    [name],
  );
}
