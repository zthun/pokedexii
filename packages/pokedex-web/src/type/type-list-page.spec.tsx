import { ZCircusBy } from "@zthun/cirque";
import { ZCircusSetupRenderer } from "@zthun/cirque-du-react";
import { ZDataSourceStatic } from "@zthun/helpful-query";
import type { IZType } from "@zthun/pokedex";
import { ZType, ZTypeBuilder } from "@zthun/pokedex";
import { describe, expect, it } from "vitest";
import { mock } from "vitest-mock-extended";

import type { IZResourceService } from "../resource/resource-service.mjs";
import { ZTypeListPageComponentModel } from "./type-list-page.cm.mjs";
import { ZTypeListPage } from "./type-list-page.js";
import { ZTypeServiceContext } from "./type-service.mjs";

describe("ZTypeListPage", () => {
  const renderChart = async (types: IZType[]) => {
    const service = mock<IZResourceService<IZType>>();
    const source = new ZDataSourceStatic(types);
    service.retrieve.mockImplementation((request) => source.retrieve(request));
    const driver = await new ZCircusSetupRenderer(
      <ZTypeServiceContext value={service}>
        <ZTypeListPage />
      </ZTypeServiceContext>,
    ).setup();
    const target = await ZCircusBy.first(driver, ZTypeListPageComponentModel);
    return target.chart();
  };

  it("shows all 18 types in the same order on both axes", async () => {
    const types = Object.values(ZType)
      .filter(
        (name) => ![ZType.Shadow, ZType.Stellar, ZType.Unknown].includes(name),
      )
      .map((name) => new ZTypeBuilder().name(name).build());
    const { defenders, attacks } = await renderChart(types);
    expect(defenders).toHaveLength(18);
    expect(attacks.map(({ attacker }) => attacker)).toEqual(defenders);
    for (const row of attacks) {
      expect(row.damage).toHaveLength(18);
    }
  });

  it("reads outgoing damage across each row and leaves neutral cells blank", async () => {
    const { defenders, attacks } = await renderChart([
      new ZTypeBuilder().ground().build(),
      new ZTypeBuilder().electric().build(),
      new ZTypeBuilder().water().build(),
    ]);
    expect(defenders).toEqual(["Electric", "Ground", "Water"]);
    expect(attacks).toEqual([
      { attacker: "Electric", damage: ["1/2", "0", "2"] },
      { attacker: "Ground", damage: ["2", "", ""] },
      { attacker: "Water", damage: ["", "2", "1/2"] },
    ]);
  });
});
