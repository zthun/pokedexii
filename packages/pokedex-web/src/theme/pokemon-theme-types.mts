import type { IZFashion } from "@zthun/fashion-theme";
import { ZFashionBuilder, ZFashionStateBuilder } from "@zthun/fashion-theme";
import type { ZType } from "@zthun/pokedex";

/** Maps Pokémon types to their badge styles. */
export interface IZPokemonThemeTypes extends Record<ZType, IZFashion> {}

// The type icons share a navy outline, also used for labels on light badges.
function createTypeFashion(
  name: string,
  highlight: string,
  base: string,
  border: string,
  contrast = "#15213b",
) {
  return new ZFashionBuilder()
    .name(name)
    .idle(
      new ZFashionStateBuilder()
        .foreground(`linear-gradient(180deg, ${highlight}, ${base})`)
        .border(border)
        .contrast(contrast)
        .build(),
    )
    .build();
}

/** Creates the badge style for the Bug type. */
export function createBugTypeFashion() {
  return createTypeFashion("Bug", "#eaffab", "#c7ed47", "#82b72c");
}

/** Creates the badge style for the Dark type. */
export function createDarkTypeFashion() {
  return createTypeFashion("Dark", "#514973", "#302944", "#a398d8", "#f4f0ff");
}

/** Creates the badge style for the Dragon type. */
export function createDragonTypeFashion() {
  return createTypeFashion("Dragon", "#c8bcff", "#a391ff", "#6652d6");
}

/** Creates the badge style for the Electric type. */
export function createElectricTypeFashion() {
  return createTypeFashion("Electric", "#fffac2", "#ffe23d", "#ffa725");
}

/** Creates the badge style for the Fairy type. */
export function createFairyTypeFashion() {
  return createTypeFashion("Fairy", "#ffd6ed", "#ff99d4", "#ff74b7");
}

/** Creates the badge style for the Fighting type. */
export function createFightingTypeFashion() {
  return createTypeFashion("Fighting", "#ffb897", "#ff8055", "#d34539");
}

/** Creates the badge style for the Fire type. */
export function createFireTypeFashion() {
  return createTypeFashion("Fire", "#fff582", "#ffab27", "#ff5732");
}

/** Creates the badge style for the Flying type. */
export function createFlyingTypeFashion() {
  return createTypeFashion("Flying", "#e9f7ff", "#a2d4ff", "#659fe7");
}

/** Creates the badge style for the Ghost type. */
export function createGhostTypeFashion() {
  return createTypeFashion("Ghost", "#ebdfff", "#b196ff", "#7454c3");
}

/** Creates the badge style for the Grass type. */
export function createGrassTypeFashion() {
  return createTypeFashion("Grass", "#c6ff94", "#68e59a", "#24bb75");
}

/** Creates the badge style for the Ground type. */
export function createGroundTypeFashion() {
  return createTypeFashion("Ground", "#ffdaa3", "#ffad60", "#cc7341");
}

/** Creates the badge style for the Ice type. */
export function createIceTypeFashion() {
  return createTypeFashion("Ice", "#e0ffff", "#a4f3ff", "#78e7ff");
}

/** Creates the badge style for the Normal type. */
export function createNormalTypeFashion() {
  return createTypeFashion("Normal", "#fffaf3", "#e7dace", "#afa399");
}

/** Creates the badge style for the Poison type. */
export function createPoisonTypeFashion() {
  return createTypeFashion("Poison", "#ffd8ff", "#da8aff", "#aa54d4");
}

/** Creates the badge style for the Psychic type. */
export function createPsychicTypeFashion() {
  return createTypeFashion("Psychic", "#ffb4da", "#ff7db6", "#ec4887");
}

/** Creates the badge style for the Rock type. */
export function createRockTypeFashion() {
  return createTypeFashion("Rock", "#f2cd86", "#cf9559", "#a77146");
}

/** Creates the badge style for the Steel type. */
export function createSteelTypeFashion() {
  return createTypeFashion("Steel", "#d8e8f3", "#b2c9df", "#879bb5");
}

/** Creates the badge style for the Shadow type. */
export function createShadowTypeFashion() {
  return createTypeFashion(
    "Shadow",
    "#373952",
    "#15213b",
    "#78799b",
    "#ffffff",
  );
}

/** Creates the badge style for the Unknown type. */
export function createUnknownTypeFashion() {
  return createTypeFashion("Unknown", "#f4f6fa", "#cbd2df", "#818da3");
}

/** Creates the badge style for the Water type. */
export function createWaterTypeFashion() {
  return createTypeFashion("Water", "#a2ecff", "#55dafe", "#218cff");
}
