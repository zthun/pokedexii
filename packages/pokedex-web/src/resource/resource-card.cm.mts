import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import {
  ZAlertComponentModel,
  ZSuspenseComponentModel,
} from "@zthun/fashion-boutique";

/** Provides test access to an async resource card. */
export class ZResourceCardComponentModel extends ZCircusComponentModel {
  /** The CSS selector for the root of an async resource card. */
  public static readonly Selector = ".ZResourceCard-root";

  /** Finds the resource error alert, or returns null when absent. */
  public error(): Promise<ZAlertComponentModel | null> {
    return ZCircusBy.optional(
      this.driver,
      ZAlertComponentModel,
      "resource-load-error",
    );
  }

  /** Checks whether the loading indicator is visible. */
  public async loading(): Promise<boolean> {
    const suspense = await ZCircusBy.optional(
      this.driver,
      ZSuspenseComponentModel,
    );

    return suspense != null;
  }

  /** Waits for the loading indicator to disappear. */
  public async load(): Promise<void> {
    return this.driver.wait(() => this.loading().then((l) => !l));
  }
}
