import { ZImage } from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";

/** Renders the Poké Ball artwork in the application banner. */
export function ZPokedexAvatar() {
  return <ZImage src="/png/pokeball-512x512.png" width={ZSizeFixed.Medium} />;
}
