import { Locator, Page } from "@playwright/test";
import ElementActionHelper from "../../helper/elementActionHelper";

export default class OrderCompletedPage {
  page: Page;
  elementActionHelper: ElementActionHelper;

  orderCompletedText: Locator;
  thankYouHeading: Locator;
  orderNumberLabel: Locator;
  orderNumberDetails: Locator;
  confirmationEmailLink: Locator;
  returnToShopButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.elementActionHelper = new ElementActionHelper();

    this.orderCompletedText = page.getByText("Order Completed", {
      exact: true,
    });

    this.thankYouHeading = page.getByRole("heading", {
      name: "Thank you for your order!",
      exact: true,
    });

    this.orderNumberLabel = page.getByText(/Your order number:/).first();

    this.orderNumberDetails = this.orderNumberLabel;

    this.confirmationEmailLink = page.getByRole("link", {
      name: "newsletter@openui5isgreat.corp",
      exact: true,
    });

    this.returnToShopButton = page.getByLabel("Order Completed Footer").getByRole("button", {
        name: "Return to Shop",
        exact: true,
      });
  }

  async waitForOrderCompletedPage(): Promise<void> {
    await this.orderCompletedText.waitFor({
      state: "visible",
    });

    await this.thankYouHeading.waitFor({
      state: "visible",
    });

    await this.orderNumberLabel.waitFor({
      state: "visible",
    });

    await this.returnToShopButton.waitFor({
      state: "visible",
    });
  }

  async returnToShop(): Promise<void> {
    await this.elementActionHelper.click(this.returnToShopButton);

    await this.orderCompletedText.waitFor({
      state: "hidden",
    });
  }
}