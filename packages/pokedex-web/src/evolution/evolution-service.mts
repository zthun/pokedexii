import { useAsyncState } from "@zthun/helpful-react";
import type { IZEvolution } from "@zthun/pokedex";
import { ZHttpService } from "@zthun/webigail-http";
import { createContext, use } from "react";

import type { IZResourceService } from "../resource/resource-service.mjs";
import { ZResourceService } from "../resource/resource-service.mjs";

function createEvolutionService(): IZResourceService<IZEvolution> {
  return new ZResourceService<IZEvolution>(new ZHttpService(), "evolutions");
}

/** React context for overriding the evolution chain data source. */
export const ZEvolutionServiceContext = createContext(createEvolutionService());

/** Returns the evolution chain data source from React context. */
export function useEvolutionService() {
  return use(ZEvolutionServiceContext);
}

/**
 * Returns the async state of a evolution chain request.
 *
 * @param name -
 *        The evolution chain ID as a string.
 */
export function useEvolution(name: string) {
  const service = useEvolutionService();
  return useAsyncState(() => service.get(name), [name]);
}
