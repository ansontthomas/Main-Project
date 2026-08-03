import { Locator, Page } from "@playwright/test";

export default class CatalogSearchPage {
  page: Page;

  searchField: Locator;
  searchResultsList: Locator;
  searchResultItems: Locator;
  noProductsFoundMessage: Locator;
  categoryBackButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.searchField = page.getByRole("searchbox", {
      name: "Search",
      exact: true,
    });
    this.searchResultsList = page
      .getByRole("navigation", {
        name: "List Of Categories",
        exact: true,
      })
      .getByRole("list");
    this.searchResultItems = this.searchResultsList
      .getByRole("listitem")
      .filter({
        hasNotText: "No products found",
      });

    this.noProductsFoundMessage = this.searchResultsList.getByText(
      "No products found",
      {
        exact: true,
      }
    );

    this.categoryBackButton = page.getByRole("button", {
      name: "Back",
      exact: true,
    });
  }

  searchResult(productName: string): Locator {
    return this.searchResultItems.filter({
      has: this.page.getByText(productName, {
        exact: true,
      }),
    });
  }

  firstSearchResult(): Locator {
    return this.searchResultItems.first();
  }

  async enterSearchTerm(searchTerm: string): Promise<void> {
    await this.searchField.fill(searchTerm);
  }

  async clearSearchTerm(): Promise<void> {
    await this.searchField.clear();
  }

  async selectSearchResult(productName: string): Promise<void> {
    await this.searchResult(productName).click();
  }

  async returnToSearchResults(): Promise<void> {
    await this.categoryBackButton.click();
  }

  async getDisplayedSearchResultNames(): Promise<string[]> {
    const resultCount = await this.searchResultItems.count();
    const productNames: string[] = [];

    for (let index = 0; index < resultCount; index++) {
      const productTitle = this.searchResultItems
        .nth(index)
        .locator(".sapMObjLTitle")
        .first();

      const productName = (await productTitle.innerText()).trim();

      if (productName) {
        productNames.push(productName);
      }
    }

    return productNames;
  }
}