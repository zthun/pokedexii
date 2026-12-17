import {
  useCss,
  useFashionTheme,
  ZAvatar,
  ZImage,
  ZStack,
} from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";
import { ZColorPicker } from "@zthun/fashion-theme";
import { css } from "@zthun/helpful-fn";
import { ZDataRequestBuilder } from "@zthun/helpful-query";
import { useAsyncState } from "@zthun/helpful-react";
import type { IZType, ZType } from "@zthun/pokedex";
import { sortBy, startCase } from "lodash-es";

import { ZPokedexiiRouteTypes } from "../app/route.mjs";
import { ZResourceCard } from "../resource/resource-card.js";
import { useTypeService } from "./type-service.mjs";

const TypeRequest = new ZDataRequestBuilder().size(18).build();

function damage(attacker: IZType, defender: ZType) {
  if (attacker.noDamageTo.includes(defender)) {
    return "0";
  }

  if (attacker.halfDamageTo.includes(defender)) {
    return "1/2";
  }

  if (attacker.doubleDamageTo.includes(defender)) {
    return "2";
  }

  return "";
}

/** Displays single-type damage multipliers by attacking row and defending column. */
export function ZTypeListPage() {
  const service = useTypeService();
  const [types] = useAsyncState(() => service.retrieve(TypeRequest), [service]);
  const theme = useFashionTheme();
  const { background, border } = new ZColorPicker(theme.body).idle;
  const success = new ZColorPicker(theme.success).idle;
  const warning = new ZColorPicker(theme.warning).idle;
  const error = new ZColorPicker(theme.error).idle;

  const chart = useCss(css`
    & {
      overflow: auto;
    }

    table {
      border-spacing: 0;
      text-align: center;
    }

    th,
    td {
      padding: 0.125rem 0.375rem;
      border-right: 0.0625rem solid ${border};
      border-bottom: 0.0625rem solid ${border};
      vertical-align: middle;
    }

    td[data-damage="2"] {
      background: ${success.background};
      color: ${success.contrast};
    }

    td[data-damage="1/2"] {
      background: ${warning.background};
      color: ${warning.contrast};
    }

    td[data-damage="0"] {
      background: ${error.background};
      color: ${error.contrast};
    }

    th {
      position: sticky;
      background: ${background};
      white-space: nowrap;
    }

    thead th {
      top: 0;
      z-index: 1;
      border-top: 1px solid ${border};
    }

    th:first-child {
      left: 0;
      text-align: center;
      border-left: 1px solid ${border};
    }

    thead th:first-child {
      z-index: 2;
    }
  `);

  return (
    <ZResourceCard
      className="ZTypeListPage-root"
      resource={[types]}
      CardProps={{
        TitleProps: {
          avatar: <ZAvatar value={ZPokedexiiRouteTypes.avatar} />,
          heading: ZPokedexiiRouteTypes.name,
          subHeading: ZPokedexiiRouteTypes.description,
        },
      }}
    >
      {([records]) => {
        const ordered = sortBy(records, "name");

        return (
          <ZStack className={chart}>
            <table aria-label="Type effectiveness">
              <thead>
                <tr>
                  <th>
                    Def →<br />
                    Atk ↓
                  </th>
                  {ordered.map((defender) => (
                    <th
                      key={defender.id}
                      scope="col"
                      data-defender={defender.name}
                      title={startCase(defender.name)}
                    >
                      <ZImage
                        width={ZSizeFixed.Small}
                        height={ZSizeFixed.Small}
                        src={defender.artwork}
                      />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ordered.map((attacker) => (
                  <tr key={attacker.id}>
                    <th
                      scope="row"
                      data-attacker={attacker.name}
                      title={startCase(attacker.name)}
                    >
                      <ZImage
                        width={ZSizeFixed.Small}
                        height={ZSizeFixed.Small}
                        src={attacker.artwork}
                      />
                    </th>
                    {ordered.map(({ name }) => {
                      const modifier = damage(attacker, name);
                      return (
                        <td key={name} data-damage={modifier}>
                          {modifier}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </ZStack>
        );
      }}
    </ZResourceCard>
  );
}
