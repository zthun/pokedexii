import {
  useExplorer,
  ZExplorerTreeNode,
  ZExplorerTreeNodeRoute,
  ZFlex,
  ZHidden,
  ZImage,
  ZStack,
} from "@zthun/fashion-boutique";
import { ZSizeFixed, ZSizeVaried } from "@zthun/fashion-tailor";

import { ZPokedexiiRoutes } from "./route.mjs";

/** Renders navigation links for the Pokémon and type lists. */
export function ZPokedexSidebar() {
  const { expanded } = useExplorer();

  return (
    <ZStack gap={ZSizeFixed.Medium} height={ZSizeVaried.Full}>
      <ZExplorerTreeNode
        nonInteractive
        avatar={
          <ZImage
            src="/images/site-map/pokeball.png"
            width={expanded ? ZSizeFixed.Medium : ZSizeFixed.Small}
          />
        }
        heading={<ZHidden on={!expanded}>Pokedexii</ZHidden>}
      />

      <ZFlex grow={1}>
        {ZPokedexiiRoutes.map((r) => (
          <ZExplorerTreeNodeRoute key={r.path} value={r} />
        ))}
      </ZFlex>
    </ZStack>
  );
}
