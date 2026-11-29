import { useAsyncState } from "@zthun/helpful-react";
import type { IZPokemon } from "@zthun/pokedex";
import { ZPokemonBuilder } from "@zthun/pokedex";
import { ZHttpService } from "@zthun/webigail-http";
import { createContext, use } from "react";

import type { IZResourceService } from "../resource/resource-service.mjs";
import { ZResourceService } from "../resource/resource-service.mjs";

function createPokemonService(): IZResourceService<IZPokemon> {
  return new ZResourceService<IZPokemon>(new ZHttpService(), "pokemon");
}
/** React context for overriding the Pokémon variety data source. */
export const ZPokemonServiceContext = createContext(createPokemonService());

/** Returns the Pokémon variety data source from React context. */
export function usePokemonService() {
  return use(ZPokemonServiceContext);
}

/**
 * Returns the async state of a Pokémon variety request.
 *
 * @param name -
 *        The resource name. An empty value yields a placeholder record.
 */
export function usePokemon(name: string | null | undefined) {
  const service = usePokemonService();
  return useAsyncState(
    () =>
      name ? service.get(name) : Promise.resolve(new ZPokemonBuilder().build()),
    [name],
  );
}
