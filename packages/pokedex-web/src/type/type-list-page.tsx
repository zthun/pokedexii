import { useCss, useFashionTheme, ZAvatar } from "@zthun/fashion-boutique";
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
  const { surface } = useFashionTheme();
  const { background, border } = new ZColorPicker(surface).idle;
  const chart = useCss(css`
    & {
      overflow: auto;
      max-height: 75vh;
    }

    table {
      width: 100%;
      border-spacing: 0;
      text-align: center;
      font-variant-numeric: tabular-nums;
    }

    th,
    td {
      height: 2rem;
      padding: 0.125rem 0.375rem;
      border-right: 1px solid ${border};
      border-bottom: 1px solid ${border};
    }

    th {
      position: sticky;
      background: ${background};
      font-size: 0.875rem;
      white-space: nowrap;
    }

    thead th {
      top: 0;
      z-index: 1;
      border-top: 1px solid ${border};
    }

    th:first-child {
      left: 0;
      text-align: left;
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
          <div className={chart}>
            <table aria-label="Type effectiveness">
              <thead>
                <tr>
                  <th>
                    Defense →<br />
                    Attack ↓
                  </th>
                  {ordered.map(({ name }) => (
                    <th key={name} scope="col">
                      {startCase(name)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ordered.map((attacker) => (
                  <tr key={attacker.name}>
                    <th scope="row">{startCase(attacker.name)}</th>
                    {ordered.map(({ name }) => (
                      <td key={name}>{damage(attacker, name)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }}
    </ZResourceCard>
  );
}
