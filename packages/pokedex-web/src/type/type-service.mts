import type { IZType } from "@zthun/pokedex";
import { ZHttpService } from "@zthun/webigail-http";
import { createContext, use } from "react";

import type { IZResourceService } from "../resource/resource-service.mjs";
import { ZResourceService } from "../resource/resource-service.mjs";

function createTypeService(): IZResourceService<IZType> {
  return new ZResourceService(new ZHttpService(), "types");
}

/** React context for overriding the type data source. */
export const ZTypeServiceContext = createContext(createTypeService());

/** Returns the type data source from React context. */
export function useTypeService() {
  return use(ZTypeServiceContext);
}
