import { Locator, Page } from "@playwright/test";

export default class ProductCatalogPage {
  page: Page;

  categoryRows: Locator;
  productList: Locator;
  productEntries: Locator;
  backButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.categoryRows = page.getByTitle(/^Open category /);
    this.productList = page
      .getByRole("list")
      .filter({
        has: page.getByTitle(/^Open details for /),
      });

    this.productEntries = this.productList.getByTitle(/^Open details for /);

    this.backButton = page.getByRole("button", {
      name: "Back",
      exact: true,
    });
  }

  categoryRow(categoryName: string): Locator {
    return this.page.getByTitle(`Open category ${categoryName}`, {
      exact: true,
    });
  }

  categoryCount(categoryName: string): Locator {
    return this.categoryRow(categoryName).getByLabel(/^Counter \d+$/);
  }

  categoryHeading(categoryName: string): Locator {
    return this.page.getByRole("heading", {
      name: categoryName,
      exact: true,
    });
  }

  firstProductEntry(): Locator {
    return this.productEntries.first();
  }

  async selectCategory(categoryName: string): Promise<void> {
    await this.categoryRow(categoryName).click();
  }

  async getDisplayedCategoryCount(categoryName: string): Promise<number> {
    const countText = (await this.categoryCount(categoryName).innerText()).trim();
    const count = Number(countText);

    if (!Number.isInteger(count)) {
      throw new Error(
        `Invalid product count displayed for category ${categoryName}: ${countText}`
      );
    }

    return count;
  }

  async returnToCategoryList(): Promise<void> {
    await this.backButton.click();
  }
}