import { ZContentTitle, ZImage, ZStack, ZTile } from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";
import type { IZSpecies } from "@zthun/pokedex";
import { padStart, startCase } from "lodash-es";

import { ZTypeBadges } from "../type/type-badges.js";

/** Props for a selectable species summary. */
export interface IZSpeciesTile {
  species: IZSpecies;
  onActivate: () => void;
}

/** Displays a species and opens its details when activated. */
export function ZSpeciesTile({ species, onActivate }: IZSpeciesTile) {
  return (
    <ZTile
      className="ZSpeciesTile-root"
      name={species.name}
      onActivate={onActivate}
    >
      <ZStack gap={ZSizeFixed.Small}>
        <ZContentTitle
          heading={startCase(species.name)}
          subHeading={`#${padStart(String(species.id), 4, "0")}`}
        />
        <ZStack align={{ items: "center" }}>
          <ZImage
            src={species.artwork}
            width={ZSizeFixed.ExtraLarge}
            height={ZSizeFixed.ExtraLarge}
            fit="scale-down"
            name={species.name}
          />
        </ZStack>
        <ZTypeBadges types={species.types} />
      </ZStack>
    </ZTile>
  );
}
