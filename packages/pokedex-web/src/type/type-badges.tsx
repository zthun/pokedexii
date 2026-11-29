import type { IZComponentStyle } from "@zthun/fashion-boutique";
import { ZGrid, ZIconFontAwesome } from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";
import { cssJoinDefined } from "@zthun/helpful-fn";
import type { IZPokemonWeakness, ZType } from "@zthun/pokedex";
import type { ReactNode } from "react";
import { useMemo } from "react";

import { ZTypeBadge } from "./type-badge.js";

interface IZTypeWithBadge {
  type: ZType;
  suffix?: ReactNode;
}

function typeIsPokemonWeakness(t: any): t is IZPokemonWeakness {
  return (
    typeof t === "object" && Object.prototype.hasOwnProperty.call(t, "damage")
  );
}

/** Props for displaying multiple types or weaknesses. */
export interface IZTypeBadges extends IZComponentStyle {
  /** Types and weakness records to render in order. */
  types: (ZType | IZPokemonWeakness)[];
  /** Whether to use icon-only badges. */
  compact?: boolean;
}

/**
 * Renders type or weakness badges and highlights quadruple damage.
 *
 * @param props -
 *        The display and resource options for this component.
 */
export function ZTypeBadges(props: IZTypeBadges) {
  const { className, compact, types } = props;

  const _types: IZTypeWithBadge[] = useMemo(
    () =>
      types.map((type: ZType | IZPokemonWeakness) => {
        if (typeIsPokemonWeakness(type)) {
          return {
            type: type.type,
            suffix:
              type.damage === 4 ? (
                <ZIconFontAwesome
                  className="ZTypeBadges-4x-damage"
                  name="circle-exclamation"
                  width={ZSizeFixed.ExtraSmall}
                  tooltip="This pokemon receives 4x damage from this type."
                />
              ) : undefined,
          };
        }

        return { type };
      }),
    [types],
  );
  const columns = compact ? "auto auto auto auto" : "1fr 1fr";
  const columnsXs = compact ? "auto auto auto auto" : "1fr";

  return (
    <ZGrid
      className={cssJoinDefined("ZTypeBadges-root", className)}
      columns={{ xl: columns, xs: columnsXs }}
      align={{ items: "center" }}
      justify={{ content: "start" }}
      gap={ZSizeFixed.Small}
    >
      {_types.map((t) => (
        <ZTypeBadge
          key={t.type}
          compact={compact}
          type={t.type}
          suffix={t.suffix}
        />
      ))}
    </ZGrid>
  );
}
