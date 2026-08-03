import { Locator, Page } from "@playwright/test";

export default class ProductDetailsPage {
  page: Page;

  productImage: Locator;
  addToCartButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productImage = page.locator(
      'img[id*="product--productImage-inner"][role="button"]'
    );

    this.addToCartButton = page.getByRole("button", {
      name: "Add to Cart",
      exact: true,
    });
  }

  productName(expectedProductName: string): Locator {
    return this.page
      .getByLabel("Product Header")
      .getByRole("heading", {
        name: expectedProductName,
        exact: true,
      });
  }

  productInformation(expectedProductName: string): Locator {
    return this.page.getByRole("region", {
      name: expectedProductName,
      exact: true,
    });
  }

  productSupplier(productName: string, supplier: string): Locator {
    return this.productInformation(productName).getByText(supplier, {
      exact: true,
    });
  }

  productDescription(productName: string, description: string): Locator {
    return this.productInformation(productName).getByText(description, {
      exact: true,
    });
  }

  productWeight(productName: string, weight: string): Locator {
    return this.productInformation(productName).getByText(weight, {
      exact: true,
    });
  }

  productMeasures(productName: string, measures: string): Locator {
    return this.productInformation(productName).getByText(measures, {
      exact: true,
    });
  }

  productPrice(productName: string, price: string): Locator {
    return this.productInformation(productName).getByText(price, {
      exact: true,
    });
  }

  productCurrency(productName: string, currency: string): Locator {
    return this.productInformation(productName).getByText(currency, {
      exact: true,
    });
  }

  productStatus(productName: string, status: string): Locator {
    return this.productInformation(productName).getByText(status, {
      exact: true,
    });
  }

  enlargedImageDialog(productName: string): Locator {
    return this.page.getByRole("dialog", {
      name: `Enlarged image of ${productName}`,
    });
  }

  enlargedImageName(productName: string): Locator {
    return this.enlargedImageDialog(productName)
      .locator("h2")
      .filter({
        hasText: productName,
      });
  }

  enlargedProductImage(productName: string): Locator {
    return this.enlargedImageDialog(productName).locator("img");
  }

  closeImageButton(productName: string): Locator {
    return this.enlargedImageDialog(productName).getByRole("button", {
      name: "Close",
      exact: true,
    });
  }

  async openEnlargedImage(): Promise<void> {
    await this.productImage.click();
  }

  async closeEnlargedImage(productName: string): Promise<void> {
    await this.closeImageButton(productName).click();
  }

  async addProductToCart(): Promise<void> {
    await this.addToCartButton.waitFor({
      state: "visible",
    });

    await this.addToCartButton.click();
  }
}