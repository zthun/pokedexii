import { ZBubble, ZH2, ZH3, ZImage, ZStack } from "@zthun/fashion-boutique";
import { ZSizeFixed, ZSizeVaried } from "@zthun/fashion-tailor";
import type { IZType, ZType } from "@zthun/pokedex";
import { startCase } from "lodash-es";

import { ZResourceCard } from "../resource/resource-card.js";
import { usePokemonTheme } from "../theme/pokemon-theme.mjs";
import { ZTypeBadges } from "./type-badges.js";

/** Props for displaying the damage relations of a type. */
export interface IZTypeCard {
  /** The type and the damage relations to display. */
  value: IZType;
}

/**
 * Renders a type’s offensive and defensive damage relations.
 *
 * @param props -
 *        The type record to display.
 */
export function ZTypeCard(props: IZTypeCard) {
  const { value } = props;
  const { types } = usePokemonTheme();

  const renderBadges = (header: string, types: ZType[]) => {
    if (!types.length) {
      return null;
    }

    return (
      <>
        <ZH3 compact>{header}</ZH3>
        <ZTypeBadges types={types} compact />
      </>
    );
  };

  const renderType = ([type]: [IZType]) => (
    <ZStack gap={ZSizeFixed.Medium}>
      <ZStack justify={{ content: "center" }} align={{ items: "center" }}>
        <ZBubble
          fashion={types[type.name]}
          width={ZSizeFixed.Medium}
          padding={ZSizeFixed.Medium}
          border={ZSizeFixed.ExtraLarge}
        >
          <ZImage
            src={type.artwork}
            width={ZSizeVaried.Full}
            height={ZSizeVaried.Full}
            fit="scale-down"
          />
        </ZBubble>{" "}
        <ZH2>{startCase(type.name)}</ZH2>
      </ZStack>
      {renderBadges("Double Damage From", type.doubleDamageFrom)}
      {renderBadges("Double Damage To", type.doubleDamageTo)}
      {renderBadges("Half Damage From", type.halfDamageFrom)}
      {renderBadges("Half Damage To", type.halfDamageTo)}
      {renderBadges("No Damage From", type.noDamageFrom)}
      {renderBadges("No Damage To", type.noDamageTo)}
    </ZStack>
  );

  return (
    <ZResourceCard
      className="ZTypeCard-root"
      resource={value}
      name={value.name}
    >
      {renderType}
    </ZResourceCard>
  );
}
