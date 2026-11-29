import { ZCaption, ZH1 } from "@zthun/fashion-boutique";

/** Renders the Pokedex title in the application banner. */
export function ZPokedexTitle() {
  return (
    <div className="ZPokedexApp-title">
      <ZH1 compact>Pokedexii</ZH1>
      <ZCaption compact>Catch Em' All</ZCaption>
    </div>
  );
}
