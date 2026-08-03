import { Locator } from "@playwright/test";

export default class ElementActionHelper {
  async click(
    element: Locator
  ): Promise<void> {
    await element.click();
  }

  async fill(
    element: Locator,
    value: string
  ): Promise<void> {
    await element.fill(value);
  }

  async selectCheckbox(
    checkbox: Locator
  ): Promise<void> {
    if (!(await checkbox.isChecked())) {
      await checkbox.check();
    }
  }

  async pressEnter(
    element: Locator
  ): Promise<void> {
    await element.press("Enter");
  }
}