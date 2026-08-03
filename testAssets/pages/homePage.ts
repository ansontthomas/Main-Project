import { Locator, Page } from "@playwright/test";

export default class HomePage {
  page: Page;

  welcomeHeading: Locator;
  productCatalogHeading: Locator;
  promotedItemsHeading: Locator;
  recentlyViewedItemsHeading: Locator;
  favoritesHeading: Locator;

  promotedItemsPanel: Locator;
  recentlyViewedItemsPanel: Locator;
  favoritesPanel: Locator;

  promotedProductCards: Locator;
  demoLoginButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.welcomeHeading = page.getByRole("heading", {
      name: "Welcome to the Shopping Cart",
      exact: true,
    });

    this.productCatalogHeading = page.getByRole("heading", {
      name: "Product Catalog",
      exact: true,
    });

    this.promotedItemsHeading = page.getByRole("heading", {
      name: "Promoted Items",
      exact: true,
    });

    this.recentlyViewedItemsHeading = page.getByRole("heading", {
      name: "Recently Viewed Items",
      exact: true,
    });

    this.favoritesHeading = page.getByRole("heading", {
      name: "Favorites",
      exact: true,
    });

    this.promotedItemsPanel = page.locator(
      '[id="container-cart---welcomeView--panelPromoted"]'
    );

    this.recentlyViewedItemsPanel = page.locator(
      '[id="container-cart---welcomeView--panelViewed"]'
    );

    this.favoritesPanel = page.locator(
      '[id="container-cart---welcomeView--panelFavorite"]'
    );

    this.promotedProductCards = this.promotedItemsPanel.locator(
      "div.sapUiRespGrid[id*='welcomeView--promotedRow-']"
    );

    this.demoLoginButton = page.getByRole("button", {
      name: "Login",
      exact: true,
    });
  }

  async launchApplication(): Promise<void> {
    const appPath = process.env.APP_PATH;

    if (!appPath) {
      throw new Error(
        "Application launch failed: APP_PATH is missing from env/.env"
      );
    }

    await this.page.goto(appPath, {
      waitUntil: "domcontentloaded",
    });

    await this.welcomeHeading.waitFor({
      state: "visible",
    });
  }

  homeProductCard(sectionPanel: Locator, productName: string): Locator {
    return sectionPanel
      .locator("div.sapUiRespGrid")
      .filter({
        has: this.page.getByTitle(`Open details for ${productName}`, {
          exact: true,
        }),
      })
      .first();
  }

  recentlyViewedProductCard(productName: string): Locator {
    return this.homeProductCard(this.recentlyViewedItemsPanel, productName);
  }

  favoriteProductCard(productName: string): Locator {
    return this.homeProductCard(this.favoritesPanel, productName);
  }

  promotedProductCard(productName: string): Locator {
    return this.homeProductCard(this.promotedItemsPanel, productName);
  }

  homeProductStatus(productCard: Locator, status: string): Locator {
    return productCard.getByText(status, {
      exact: true,
    });
  }

  addToShoppingCartButton(productCard: Locator): Locator {
    return productCard.getByRole("button", {
      name: "Add to Shopping Cart",
      exact: true,
    });
  }

  recentlyViewedProductStatus(productName: string, status: string): Locator {
    return this.homeProductStatus(
      this.recentlyViewedProductCard(productName),
      status
    );
  }

  favoriteProductStatus(productName: string, status: string): Locator {
    return this.homeProductStatus(this.favoriteProductCard(productName), status);
  }

  promotedProductStatus(productName: string, status: string): Locator {
    return this.homeProductStatus(this.promotedProductCard(productName), status);
  }
  firstPromotedProductCard(): Locator {
    return this.promotedProductCards.first();
  }
  firstAvailablePromotedProductCard(): Locator {
    return this.promotedProductCards
      .filter({
        has: this.page.getByText("Available", {
          exact: true,
        }),
      })
      .first();
  }

  firstAvailablePromotedProductStatus(): Locator {
    return this.homeProductStatus(
      this.firstAvailablePromotedProductCard(),
      "Available"
    );
  }

  async selectFirstPromotedProduct(): Promise<string> {
    const firstProductCard = this.firstPromotedProductCard();

    await firstProductCard.waitFor({
      state: "visible",
    });

    const productLink = firstProductCard.getByRole("link").first();

    await productLink.waitFor({
      state: "visible",
    });

    const productName = (await productLink.innerText()).trim();

    if (!productName) {
      throw new Error("Unable to capture the first promoted product name");
    }

    await productLink.click();

    return productName;
  }

  async addFirstAvailablePromotedProductToCart(): Promise<string> {
    const availableProductCard = this.firstAvailablePromotedProductCard();

    await availableProductCard.waitFor({
      state: "visible",
    });

    const productLink = availableProductCard.getByRole("link").first();

    await productLink.waitFor({
      state: "visible",
    });

    const productName = (await productLink.innerText()).trim();

    if (!productName) {
      throw new Error("Unable to capture an Available promoted product name");
    }

    await this.addToShoppingCartButton(availableProductCard).click();

    return productName;
  }

  async addRecentlyViewedProductToCart(productName: string): Promise<void> {
    const productCard = this.recentlyViewedProductCard(productName);

    await productCard.waitFor({
      state: "visible",
    });

    await this.addToShoppingCartButton(productCard).click();
  }

  async addFavoriteProductToCart(productName: string): Promise<void> {
    const productCard = this.favoriteProductCard(productName);

    await productCard.waitFor({
      state: "visible",
    });

    await this.addToShoppingCartButton(productCard).click();
  }

  favoriteProduct(productName: string): Locator {
    return this.favoritesPanel.getByText(productName, {
      exact: true,
    });
  }

  async selectFavoriteProduct(productName: string): Promise<void> {
    await this.favoriteProduct(productName).click();
  }

  recentlyViewedProduct(productName: string): Locator {
    return this.recentlyViewedItemsPanel.getByText(productName, {
      exact: true,
    });
  }

  async selectRecentlyViewedProduct(productName: string): Promise<void> {
    await this.recentlyViewedProduct(productName).click();
  }

  loginSuccessMessage(message: string): Locator {
    return this.page.getByText(message, {
      exact: true,
    });
  }

  async selectDemoLogin(): Promise<void> {
    await this.demoLoginButton.click();
  }
}