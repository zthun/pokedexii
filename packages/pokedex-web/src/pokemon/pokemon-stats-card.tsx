import {
  ZChartProgress,
  ZDataPointBuilder,
  ZImage,
  ZStack,
} from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";
import { cssJoinDefined } from "@zthun/helpful-fn";
import type { IZPokemon } from "@zthun/pokedex";
import { ZPokemonMaxBaseStat } from "@zthun/pokedex";

import { ZResourceCard } from "../resource/resource-card.js";
import { usePokemonTheme } from "../theme/pokemon-theme.mjs";
import type { IZPokemonResourceCard } from "./pokemon-resource-card.mjs";
import { usePokemon } from "./pokemon-service.mjs";

/**
 * Renders base stats and effort yields for the selected variety.
 *
 * @param props -
 *        The display and resource options for this component.
 */
export function ZPokemonStatsCard(props: IZPokemonResourceCard) {
  const { pokemonName } = props;
  const [pokemon] = usePokemon(pokemonName);
  const { stats: theme } = usePokemonTheme();

  const renderContent = ([pokemon]: IZPokemon[]) => {
    const { stats } = pokemon;

    const hp = new ZDataPointBuilder(stats.hp.base, ZPokemonMaxBaseStat)
      .name("Hit Points")
      .fashion(theme.hp)
      .build();
    const attack = new ZDataPointBuilder(stats.attack.base, ZPokemonMaxBaseStat)
      .name("Attack")
      .fashion(theme.attack)
      .build();
    const defense = new ZDataPointBuilder(
      stats.defense.base,
      ZPokemonMaxBaseStat,
    )
      .name("Defense")
      .fashion(theme.defense)
      .build();
    const specialAttack = new ZDataPointBuilder(
      stats.specialAttack.base,
      ZPokemonMaxBaseStat,
    )
      .name("Special Attack")
      .fashion(theme.specialAttack)
      .build();
    const specialDefense = new ZDataPointBuilder(
      stats.specialDefense.base,
      ZPokemonMaxBaseStat,
    )
      .name("Special Defense")
      .fashion(theme.specialDefense)
      .build();
    const speed = new ZDataPointBuilder(stats.speed.base, ZPokemonMaxBaseStat)
      .name("Speed")
      .fashion(theme.speed)
      .build();

    return (
      <ZStack gap={ZSizeFixed.Small}>
        <ZChartProgress points={hp} height={ZSizeFixed.Small} name="hp" />
        <ZChartProgress
          points={attack}
          height={ZSizeFixed.Small}
          name="attack"
        />
        <ZChartProgress
          points={defense}
          height={ZSizeFixed.Small}
          name="defense"
        />
        <ZChartProgress
          points={specialAttack}
          height={ZSizeFixed.Small}
          name="special-attack"
        />
        <ZChartProgress
          points={specialDefense}
          height={ZSizeFixed.Small}
          name="special-defense"
        />
        <ZChartProgress points={speed} height={ZSizeFixed.Small} name="speed" />
      </ZStack>
    );
  };

  return (
    <ZResourceCard
      className={cssJoinDefined("ZPokemonStatsCard-root")}
      CardProps={{
        TitleProps: {
          heading: "Stats",
          subHeading: `Max base value is ${ZPokemonMaxBaseStat}`,
          avatar: (
            <ZImage
              src="/images/mechanics/stats.png"
              width={ZSizeFixed.Medium}
            />
          ),
        },
      }}
      resource={pokemon}
      name={pokemonName}
    >
      {renderContent}
    </ZResourceCard>
  );
}
