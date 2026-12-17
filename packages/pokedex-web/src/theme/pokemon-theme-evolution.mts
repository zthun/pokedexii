import {
  rgb,
  white,
  ZFashionBuilder,
  ZFashionStateBuilder,
} from "@zthun/fashion-theme";

/** Creates the style used for evolution components. */
export function createEvolutionFashion() {
  return new ZFashionBuilder()
    .name("Evolution")
    .idle(
      new ZFashionStateBuilder()
        .foreground(rgb(90, 90, 90))
        .border(white())
        .contrast(white())
        .build(),
    )
    .hover(
      new ZFashionStateBuilder()
        .background(rgb(81, 73, 115))
        .border(rgb(206, 173, 255))
        .build(),
    )
    .focus(new ZFashionStateBuilder().border(rgb(144, 202, 249)).build())
    .build();
}
