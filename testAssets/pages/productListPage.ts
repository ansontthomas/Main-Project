import { Locator, Page } from "@playwright/test";

export default class ProductListPage {
  page: Page;

  categoryProductList: Locator;
  productRows: Locator;
  noProductsFoundMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    this.categoryProductList = page.locator(
      "ul[id*='category--productList-listUl']"
    );

    this.productRows = this.categoryProductList.locator(
      'li[title^="Open details for"]'
    );

    this.noProductsFoundMessage = this.categoryProductList.getByText(
      "No products found",
      {
        exact: true,
      }
    );
  }

  productRow(productName: string): Locator {
    return this.productRows.filter({
      has: this.page.getByText(productName, {
        exact: true,
      }),
    });
  }

  productName(productName: string): Locator {
    return this.productRow(productName).getByText(productName, {
      exact: true,
    });
  }

  productSupplier(productName: string, supplier: string): Locator {
    return this.productRow(productName).getByText(supplier, {
      exact: true,
    });
  }

  productPrice(productName: string, price: string): Locator {
    return this.productRow(productName).getByText(price, {
      exact: true,
    });
  }

  productCurrency(productName: string, currency: string): Locator {
    return this.productRow(productName).getByText(currency, {
      exact: true,
    });
  }

  productStatus(productName: string, status: string): Locator {
    return this.productRow(productName).getByText(status, {
      exact: true,
    });
  }

  compareAction(productName: string): Locator {
    return this.productRow(productName).getByRole("link", {
      name: "Compare",
      exact: true,
    });
  }

  async selectProduct(productName: string): Promise<void> {
    await this.productRow(productName).click();
  }

  async selectCompare(productName: string): Promise<void> {
    await this.compareAction(productName).click();
  }

  async getDisplayedProductName(productName: string): Promise<string> {
    return (await this.productName(productName).innerText()).trim();
  }

  async getDisplayedProductNames(): Promise<string[]> {
    await this.categoryProductList.waitFor({
      state: "visible",
    });

    await this.productRows.first().waitFor({
      state: "visible",
    });

    const productNames: string[] = [];
    const productCount = await this.productRows.count();

    for (let index = 0; index < productCount; index++) {
      const productName = (
        await this.productRows
          .nth(index)
          .locator(".sapMObjLTitle")
          .innerText()
      ).trim();

      productNames.push(productName);
    }

    return productNames;
  }

  async getDisplayedProductStatuses(): Promise<string[]> {
    const productStatuses: string[] = [];
    const productCount = await this.productRows.count();

    for (let index = 0; index < productCount; index++) {
      const productStatus = (
        await this.productRows
          .nth(index)
          .locator(".sapMObjStatusText")
          .innerText()
      ).trim();

      productStatuses.push(productStatus);
    }

    return productStatuses;
  }

  async getDisplayedProductSuppliers(): Promise<string[]> {
    const productSuppliers: string[] = [];
    const productCount = await this.productRows.count();

    for (let index = 0; index < productCount; index++) {
      const supplier = (
        await this.productRows
          .nth(index)
          .locator(".sapMObjLAttrRow")
          .first()
          .locator(".sapMText")
          .first()
          .innerText()
      ).trim();

      productSuppliers.push(supplier);
    }

    return productSuppliers;
  }

  async getDisplayedProductPrices(): Promise<string[]> {
    const productPrices: string[] = [];
    const productCount = await this.productRows.count();

    for (let index = 0; index < productCount; index++) {
      const price = (
        await this.productRows
          .nth(index)
          .locator(".sapMObjectNumberText")
          .innerText()
      ).trim();

      productPrices.push(price);
    }

    return productPrices;
  }

  async getDisplayedProductCount(): Promise<number> {
    return await this.productRows.count();
  }
}