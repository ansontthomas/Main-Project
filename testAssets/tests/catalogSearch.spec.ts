import {
  test,
  expect,
} from "../pages/shoppingCartFixture";

import {
  catalogSearchData,
} from "../testData/catalogSearchData";

test.describe("REQ-004 | Catalog Search @functional @catalogsearch", () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.launchApplication();
  });

  test(
    "TC_034 - Verify a partial product-related term displays matching products",
    async ({ catalogSearchPage }) => {
      await test.step(
        "Verify the Product Catalog search field is available",
        async () => {
          await expect(
            catalogSearchPage.searchField,
            "[TC_034] The Product Catalog search field should be visible"
          ).toBeVisible();

          await expect(
            catalogSearchPage.searchField,
            "[TC_034] The Product Catalog search field should be enabled"
          ).toBeEnabled();
        }
      );

      await test.step(
        `Enter the partial search term ${catalogSearchData.partialTerm}`,
        async () => {
          await catalogSearchPage.enterSearchTerm(
            catalogSearchData.partialTerm
          );

          await expect(
            catalogSearchPage.searchField,
            `[TC_034] The search field should display ${catalogSearchData.partialTerm}`
          ).toHaveValue(
            catalogSearchData.partialTerm
          );
        }
      );

      await test.step(
        "Verify only matching products are displayed",
        async () => {
          await expect(
            catalogSearchPage.firstSearchResult(),
            `[TC_034] Products matching ${catalogSearchData.partialTerm} should be displayed`
          ).toBeVisible();

          const displayedProductNames =
            await catalogSearchPage
              .getDisplayedSearchResultNames();

          expect(
            displayedProductNames.length,
            "[TC_034] At least one matching product should be displayed"
          ).toBeGreaterThan(0);

          for (
            const productName of
            displayedProductNames
          ) {
            expect(
              productName.toLowerCase(),
              `[TC_034] The product ${productName} should match the partial term ${catalogSearchData.partialTerm}`
            ).toContain(
              catalogSearchData.partialTerm.toLowerCase()
            );
          }
        }
      );
    }
  );

  test(
    "TC_035 - Verify a complete product name displays the corresponding product",
    async ({ catalogSearchPage }) => {
      await test.step(
        "Enter the complete product name",
        async () => {
          await catalogSearchPage.enterSearchTerm(
            catalogSearchData.completeProductName
          );
        }
      );

      await test.step(
        "Verify only the corresponding product is displayed",
        async () => {
          await expect(
            catalogSearchPage.searchResult(
              catalogSearchData.completeProductName
            ),
            `[TC_035] The search result should display ${catalogSearchData.completeProductName}`
          ).toBeVisible();

          await expect(
            catalogSearchPage.searchResultItems,
            "[TC_035] An exact product-name search should display only one result"
          ).toHaveCount(1);
        }
      );
    }
  );

  test(
    "TC_036 - Verify an unmatched search term displays the No products found state",
    async ({ catalogSearchPage }) => {
      await test.step(
        "Enter an unmatched product term",
        async () => {
          await catalogSearchPage.enterSearchTerm(
            catalogSearchData.unmatchedTerm
          );
        }
      );

      await test.step(
        "Verify the No products found state is displayed",
        async () => {
          await expect(
            catalogSearchPage.noProductsFoundMessage,
            `[TC_036] The system should display ${catalogSearchData.noProductsFoundMessage}`
          ).toBeVisible();

          await expect(
            catalogSearchPage.searchResultItems,
            "[TC_036] Product entries should not be displayed for an unmatched search"
          ).toHaveCount(0);
        }
      );
    }
  );

  test(
    "TC_037 - Verify clearing a matching search restores the Product Catalog",
    async ({
      homePage,
      productCatalogPage,
      catalogSearchPage,
    }) => {
      await test.step(
        "Enter a matching partial product term",
        async () => {
          await catalogSearchPage.enterSearchTerm(
            catalogSearchData.partialTerm
          );

          await expect(
            catalogSearchPage.firstSearchResult(),
            `[TC_037] Products matching ${catalogSearchData.partialTerm} should be displayed`
          ).toBeVisible();
        }
      );

      await test.step(
        "Clear the active search term",
        async () => {
          await catalogSearchPage.clearSearchTerm();

          await expect(
            catalogSearchPage.searchField,
            "[TC_037] The search field should be empty after clearing"
          ).toHaveValue("");
        }
      );

      await test.step(
        "Verify the normal Product Catalog is restored",
        async () => {
          await expect(
            homePage.productCatalogHeading,
            "[TC_037] The Product Catalog should be restored after clearing the search"
          ).toBeVisible();

          await expect(
            productCatalogPage.categoryRows.first(),
            "[TC_037] Product categories should be displayed after clearing the search"
          ).toBeVisible();
        }
      );
    }
  );

  test(
    "TC_038 - Verify selecting a product from partial search results opens the corresponding Product Details page",
    async ({
      catalogSearchPage,
      productDetailsPage,
    }) => {
      await test.step(
        "Enter a partial product-related term",
        async () => {
          await catalogSearchPage.enterSearchTerm(
            catalogSearchData.partialTerm
          );

          await expect(
            catalogSearchPage.searchResult(
              catalogSearchData.completeProductName
            ),
            `[TC_038] ${catalogSearchData.completeProductName} should be displayed in the search results`
          ).toBeVisible();
        }
      );

      await test.step(
        `Select ${catalogSearchData.completeProductName}`,
        async () => {
          await catalogSearchPage.selectSearchResult(
            catalogSearchData.completeProductName
          );
        }
      );

      await test.step(
        "Verify the selected product is displayed on Product Details",
        async () => {
          await expect(
            productDetailsPage.productName(
              catalogSearchData.completeProductName
            ),
            `[TC_038] Product Details should display ${catalogSearchData.completeProductName}`
          ).toBeVisible();
        }
      );
    }
  );

  test(
    "TC_039 - Verify changing an unmatched search term to a matching term restores matching products",
    async ({ catalogSearchPage }) => {
      await test.step(
        "Enter an unmatched product term",
        async () => {
          await catalogSearchPage.enterSearchTerm(
            catalogSearchData.unmatchedTerm
          );

          await expect(
            catalogSearchPage.noProductsFoundMessage,
            "[TC_039] The No products found state should be displayed"
          ).toBeVisible();
        }
      );

      await test.step(
        "Replace the unmatched term with a matching partial term",
        async () => {
          await catalogSearchPage.enterSearchTerm(
            catalogSearchData.partialTerm
          );
        }
      );

      await test.step(
        "Verify matching products replace the No products found state",
        async () => {
          await expect(
            catalogSearchPage.noProductsFoundMessage,
            "[TC_039] The No products found state should be removed"
          ).not.toBeVisible();

          await expect(
            catalogSearchPage.firstSearchResult(),
            `[TC_039] Products matching ${catalogSearchData.partialTerm} should be displayed`
          ).toBeVisible();

          const displayedProductNames =
            await catalogSearchPage
              .getDisplayedSearchResultNames();

          for (
            const productName of
            displayedProductNames
          ) {
            expect(
              productName.toLowerCase(),
              `[TC_039] The product ${productName} should match the updated search term`
            ).toContain(
              catalogSearchData.partialTerm.toLowerCase()
            );
          }
        }
      );
    }
  );

  test(
    "TC_040 - Verify product search is case-insensitive",
    async ({ catalogSearchPage }) => {
      test.info().annotations.push({
        type: "Defect",
        description:
          "BUG_002 - Product search is case-sensitive",
      });

      await test.step(
        "Enter a product-related term using lowercase letters",
        async () => {
          await catalogSearchPage.enterSearchTerm(
            catalogSearchData.lowercaseTerm
          );
        }
      );

      await test.step(
        "Verify matching products are displayed regardless of letter case",
        async () => {
          await expect(
            catalogSearchPage.noProductsFoundMessage,
            "[TC_040] The No products found state should not be displayed for a lowercase matching term"
          ).not.toBeVisible();

          await expect(
            catalogSearchPage.searchResult(
              catalogSearchData.completeProductName
            ),
            `[TC_040] ${catalogSearchData.completeProductName} should be displayed regardless of search-term case`
          ).toBeVisible();
        }
      );
    }
  );

  test(
    "TC_041 - Verify a product can be reopened from search results after returning from Product Details",
    async ({
      catalogSearchPage,
      productDetailsPage,
    }) => {
      test.info().annotations.push({
        type: "Defect",
        description:
          "BUG_003 - A product cannot be reopened from restored search results",
      });

      await test.step(
        "Search for the complete product name",
        async () => {
          await catalogSearchPage.enterSearchTerm(
            catalogSearchData.completeProductName
          );

          await expect(
            catalogSearchPage.searchResult(
              catalogSearchData.completeProductName
            ),
            `[TC_041] ${catalogSearchData.completeProductName} should be displayed`
          ).toBeVisible();
        }
      );

      await test.step(
        "Open the product from the search results",
        async () => {
          await catalogSearchPage.selectSearchResult(
            catalogSearchData.completeProductName
          );

          await expect(
            productDetailsPage.productName(
              catalogSearchData.completeProductName
            ),
            `[TC_041] Product Details should display ${catalogSearchData.completeProductName}`
          ).toBeVisible();
        }
      );

      await test.step(
        "Select the Back button in the category product-list panel",
        async () => {
          await catalogSearchPage.returnToSearchResults();
        }
      );

      await test.step(
        "Verify the previous search term and result remain available",
        async () => {
          await expect(
            catalogSearchPage.searchField,
            `[TC_041] The search field should retain ${catalogSearchData.completeProductName}`
          ).toHaveValue(
            catalogSearchData.completeProductName
          );

          await expect(
            catalogSearchPage.searchResult(
              catalogSearchData.completeProductName
            ),
            `[TC_041] ${catalogSearchData.completeProductName} should remain available`
          ).toBeVisible();
        }
      );

      await test.step(
        "Select the same product again and verify Product Details reopens",
        async () => {
          await catalogSearchPage.selectSearchResult(
            catalogSearchData.completeProductName
          );

          await expect(
            productDetailsPage.productName(
              catalogSearchData.completeProductName
            ),
            `[TC_041] Product Details should reopen for ${catalogSearchData.completeProductName}`
          ).toBeVisible();
        }
      );
    }
  );

  test(
    "TC_042 - Verify additional whitespace in a product-related search term does not affect product search",
    async ({ catalogSearchPage }) => {
      test.info().annotations.push({
        type: "Defect",
        description:
          "BUG_004 - Product search does not ignore additional whitespace",
      });

      await test.step(
        "Enter a product-related term containing additional whitespace",
        async () => {
          await catalogSearchPage.enterSearchTerm(
            catalogSearchData.additionalWhitespaceTerm
          );
        }
      );

      await test.step(
        "Verify additional whitespace does not affect the results",
        async () => {
          await expect(
            catalogSearchPage.noProductsFoundMessage,
            "[TC_042] The No products found state should not be displayed when additional whitespace is used"
          ).not.toBeVisible();

          await expect(
            catalogSearchPage.searchResult(
              catalogSearchData.completeProductName
            ),
            `[TC_042] Products matching ${catalogSearchData.normalizedProductTerm} should be displayed`
          ).toBeVisible();
        }
      );
    }
  );

  test(
    "TC_043 - Verify entering special characters is handled without an application error",
    async ({
      homePage,
      catalogSearchPage,
    }) => {
      await test.step(
        "Enter special characters in the search field",
        async () => {
          await catalogSearchPage.enterSearchTerm(
            catalogSearchData.specialCharacters
          );

          await expect(
            catalogSearchPage.searchField,
            "[TC_043] The search field should accept the special characters"
          ).toHaveValue(
            catalogSearchData.specialCharacters
          );
        }
      );

      await test.step(
        "Verify the No products found state is displayed without an application error",
        async () => {
          await expect(
            catalogSearchPage.noProductsFoundMessage,
            "[TC_043] The No products found state should be displayed for special characters"
          ).toBeVisible();

          await expect(
            catalogSearchPage.searchResultItems,
            "[TC_043] Product entries should not be displayed for special characters"
          ).toHaveCount(0);

          await expect(
            homePage.productCatalogHeading,
            "[TC_043] The Product Catalog should remain available without a technical application error"
          ).toBeVisible();
        }
      );
    }
  );
});