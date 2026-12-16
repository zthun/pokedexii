import {
  useFashionTheme,
  ZExplorer,
  ZFashionThemeContext,
  ZIconFontAwesome,
  ZLink,
  ZNavigate,
  ZNotFound,
  ZRoute,
  ZRouteMap,
  ZStack,
  ZStyled,
} from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";
import theme from "@zthun/fashion-theme-dark";
import { ZOrientation } from "@zthun/helpful-fn";
import { ZUrlBuilder } from "@zthun/webigail-url";

import { ZSpeciesDetailsPage } from "../species/species-details-page.js";
import { ZSpeciesListPage } from "../species/species-list-page.js";
import { ZTypeListPage } from "../type/type-list-page.js";
import { ZPokedexSidebar } from "./app-sidebar.js";

const Github = new ZUrlBuilder().github("zthun", "pokedexii").build();

/**
 * Represents the root entry point into the application.
 *
 * @returns
 *        The jsx to render the pokedex web application.
 */
export function ZPokedexApp() {
  const { inherit } = useFashionTheme();

  return (
    <ZFashionThemeContext value={theme}>
      <ZStyled>
        <ZExplorer
          heading={
            <ZStack
              orientation={ZOrientation.Horizontal}
              justify={{ content: "end" }}
            >
              <ZLink
                fashion={inherit}
                label={
                  <ZIconFontAwesome
                    family="brands"
                    name="github"
                    width={ZSizeFixed.ExtraSmall}
                  />
                }
                href={Github}
                target="_blank"
              ></ZLink>
            </ZStack>
          }
          sidebar={<ZPokedexSidebar />}
        >
          <ZRouteMap>
            <ZRoute path="/pokemon/:name" element={<ZSpeciesDetailsPage />} />
            <ZRoute path="/pokemon" element={<ZSpeciesListPage />} />
            <ZRoute path="/types" element={<ZTypeListPage />} />
            <ZRoute path="" element={<ZNavigate to="/pokemon" />} />
            <ZRoute path="*" element={<ZNotFound />} />
          </ZRouteMap>
        </ZExplorer>
      </ZStyled>
    </ZFashionThemeContext>
  );
}
