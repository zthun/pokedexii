import type { IZCircusDriver, IZCircusSetup } from "@zthun/cirque";
import { ZCircusBy, ZCircusDestroy } from "@zthun/cirque";
import { ZCircusSetupRenderer } from "@zthun/cirque-du-react";
import { ZDataSourceStatic } from "@zthun/helpful-query";
import type { IZType } from "@zthun/pokedex";
import { ZTypeBuilder } from "@zthun/pokedex";
import type { Mocked } from "vitest";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { mock } from "vitest-mock-extended";

import type { IZResourceService } from "../resource/resource-service.mjs";
import { ZTypeListPageComponentModel } from "./type-list-page.cm.mjs";
import { ZTypeListPage } from "./type-list-page.js";
import { ZTypeServiceContext } from "./type-service.mjs";

describe("ZTypeListPage", () => {
  const ground = new ZTypeBuilder().ground().build();
  const electric = new ZTypeBuilder().electric().build();
  const water = new ZTypeBuilder().water().build();

  const types = [ground, electric, water];

  let _renderer: IZCircusSetup;
  let _driver: IZCircusDriver;

  let _types: Mocked<IZResourceService<IZType>>;

  afterEach(() => ZCircusDestroy.sequential(_driver, _renderer));

  beforeEach(() => {
    const source = new ZDataSourceStatic(types);

    _types = mock<IZResourceService<IZType>>();
    _types.retrieve.mockImplementation((r) => source.retrieve(r));
  });

  const createTestTarget = async () => {
    const element = (
      <ZTypeServiceContext value={_types}>
        <ZTypeListPage />
      </ZTypeServiceContext>
    );

    _renderer = new ZCircusSetupRenderer(element);
    _driver = await _renderer.setup();

    return ZCircusBy.first(_driver, ZTypeListPageComponentModel);
  };

  it("reads outgoing damage across each row and leaves neutral cells blank", async () => {
    // Arrange.
    const target = await createTestTarget();
    await target.load();

    // Act.
    const { attacks } = await target.chart();

    // Assert.
    expect(attacks).toEqual([
      { attacker: electric.slug, damage: ["1/2", "0", "2"] },
      { attacker: ground.slug, damage: ["2", "", ""] },
      { attacker: water.slug, damage: ["", "2", "1/2"] },
    ]);
  });
});
