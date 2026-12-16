import { ZAvatarImageBuilder, ZRouteBuilder } from "@zthun/fashion-boutique";

export const ZPokedexiiRoutePokemon = new ZRouteBuilder()
  .path("/pokemon")
  .avatar(new ZAvatarImageBuilder().src("/images/site-map/pokemon.png").build())
  .description("Catch em' all")
  .name("Pokemon")
  .build();

export const ZPokedexiiRouteTypes = new ZRouteBuilder()
  .path("/types")
  .avatar(new ZAvatarImageBuilder().src("/images/site-map/types.png").build())
  .description("Type matchup grid")
  .name("Types")
  .build();

export const ZPokedexiiRoutes = [ZPokedexiiRoutePokemon, ZPokedexiiRouteTypes];
