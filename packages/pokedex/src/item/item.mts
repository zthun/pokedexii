import type { IZResource } from "../resource/resource.mjs";

export interface IZItem extends IZResource {
  categoryId?: number;
  cost?: number;
  flingPower?: number;
}
