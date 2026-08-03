import { Locator, Page } from "@playwright/test";

export default class ProductComparisonPage {
  page: Page;

  pageHeading: Locator;
  comparisonContainer: Locator;
  comparisonCards: Locator;

  guidancePanel: Locator;
  guidanceHeading: Locator;

  lightBoxCloseButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.pageHeading = page.getByRole("heading", {
      name: "Product Comparison",
      exact: true,
    });

    this.comparisonContainer = page.locator(
      '[id="container-cart---comparison--comparisonContainer"]'
    );
    this.comparisonCards = this.comparisonContainer.locator(
      ':scope > div > div[role="form"].sapMPanel:not([id$="comparison--placeholder"])'
    );

    this.guidancePanel = this.comparisonContainer.locator(
      '[id="container-cart---comparison--placeholder"]'
    );

    this.guidanceHeading = this.guidancePanel.getByText(
      "How to Compare Products",
      {
        exact: true,
      }
    );

    this.lightBoxCloseButton = page
      .getByRole("button", {
        name: "Close",
        exact: true,
      })
      .last();
  }

  comparisonCard(productName: string, productCode: string): Locator {
    return this.comparisonCards.filter({
      has: this.page.getByText(`${productName} - ${productCode}`, {
        exact: true,
      }),
    });
  }

  comparisonCardHeader(productName: string, productCode: string): Locator {
    return this.comparisonCard(productName, productCode).getByText(
      `${productName} - ${productCode}`,
      {
        exact: true,
      }
    );
  }

  removeProductButton(productName: string, productCode: string): Locator {
    return this.comparisonCard(productName, productCode).getByRole("button", {
      name: "Remove Product from Comparison",
      exact: true,
    });
  }

  addToCartButton(productName: string, productCode: string): Locator {
    return this.comparisonCard(productName, productCode).getByRole("button", {
      name: "Add to Cart",
      exact: true,
    });
  }

  comparisonProductImage(productName: string, productCode: string): Locator {
    return this.comparisonCard(productName, productCode).getByRole("button", {
      name: "Enlarge picture of product",
      exact: true,
    });
  }

  productPrice(productName: string, productCode: string): Locator {
    return this.comparisonCard(productName, productCode)
      .locator(".sapMObjectNumberText")
      .first();
  }

  productCurrency(productName: string, productCode: string): Locator {
    return this.comparisonCard(productName, productCode)
      .locator(".sapMObjectNumberUnit")
      .first();
  }

  productStatus(productName: string, productCode: string): Locator {
    return this.comparisonCard(productName, productCode)
      .locator(".sapMObjStatusText")
      .first();
  }

  specificationForm(productName: string, productCode: string): Locator {
    return this.comparisonCard(productName, productCode)
      .locator(".sapUiForm")
      .first();
  }

  specificationValue(
    productName: string,
    productCode: string,
    expectedValue: string
  ): Locator {
    return this.specificationForm(productName, productCode).getByText(
      expectedValue,
      {
        exact: true,
      }
    );
  }

  guidanceInstruction(instruction: string): Locator {
    return this.guidancePanel.getByText(instruction, {
      exact: true,
    });
  }

  enlargedProductImage(imageFileName: string): Locator {
    return this.page.locator(
      `.sapMLightBoxImageContainer img[src$="${imageFileName}"]`
    );
  }

  enlargedProductName(productName: string): Locator {
    return this.page
      .locator(".sapMLightBoxTitle")
      .filter({
        hasText: productName,
      })
      .last();
  }

  async waitForComparisonView(): Promise<void> {
    await this.pageHeading.waitFor({
      state: "visible",
    });

    await this.comparisonContainer.waitFor({
      state: "visible",
    });
  }

  async removeProduct(productName: string, productCode: string): Promise<void> {
    const selectedCard = this.comparisonCard(productName, productCode);

    await this.removeProductButton(productName, productCode).click();

    await selectedCard.waitFor({
      state: "hidden",
    });
  }

  async addComparedProductToCart(
    productName: string,
    productCode: string
  ): Promise<void> {
    await this.addToCartButton(productName, productCode).click();
  }

  async openEnlargedProductImage(
    productName: string,
    productCode: string
  ): Promise<void> {
    await this.comparisonProductImage(productName, productCode).click();
    await this.page.locator(".sapMLightBoxImageContainer img:visible").waitFor({
        state: "visible",
      });

    await this.enlargedProductName(productName).waitFor({
      state: "visible",
    });
  }

  async closeEnlargedProductImage(): Promise<void> {
    await this.lightBoxCloseButton.click();

    await this.page.locator(".sapMLightBoxTitle").waitFor({
      state: "hidden",
    });
  }

  async getDisplayedComparisonHeaders(): Promise<string[]> {
    const displayedHeaders: string[] = [];
    const comparisonCardCount = await this.comparisonCards.count();

    for (let index = 0; index < comparisonCardCount; index++) {
      const headerText = (
        await this.comparisonCards
          .nth(index)
          .locator(".sapMPanelHeaderTB .sapMText")
          .first()
          .innerText()
      ).trim();

      displayedHeaders.push(headerText);
    }

    return displayedHeaders;
  }
}