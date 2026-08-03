import {
  test,
  expect,
} from "../pages/shoppingCartFixture";

import {
  productCatalogData,
} from "../testData/productCatalogData";

test.describe(
  "REQ-003 | Product Catalog @functional @catalog",
  () => {
    test.beforeEach(
      async ({ homePage }) => {
        await homePage.launchApplication();
      }
    );

    test(
      "TC_014 - Verify product category names are displayed in the Product Catalog",
      async ({
        homePage,
        productCatalogPage,
      }) => {
        await test.step(
          "Verify the Product Catalog panel is displayed",
          async () => {
            await expect(
              homePage.productCatalogHeading,
              "[TC_014] The Product Catalog panel should be displayed"
            ).toBeVisible();
          }
        );

        await test.step(
          "Verify the product category names are displayed",
          async () => {
            await expect(
              productCatalogPage.categoryRows,
              `[TC_014] The Product Catalog should display ${productCatalogData.expectedCategoryCount} categories`
            ).toHaveCount(
              productCatalogData.expectedCategoryCount
            );

            for (
              const category of
              productCatalogData.categories
            ) {
              await expect(
                productCatalogPage.categoryRow(
                  category.name
                ),
                `[TC_014] The category ${category.name} should be displayed`
              ).toBeVisible();
            }
          }
        );
      }
    );

    test(
      "TC_015 - Verify each displayed product category has a corresponding numeric product count",
      async ({
        productCatalogPage,
      }) => {
        await test.step(
          "Verify every category displays a numeric product count",
          async () => {
            for (
              const category of
              productCatalogData.categories
            ) {
              const countLocator =
                productCatalogPage.categoryCount(
                  category.name
                );

              await expect(
                countLocator,
                `[TC_015] A product count should be displayed beside ${category.name}`
              ).toBeVisible();

              await expect(
                countLocator,
                `[TC_015] The product count beside ${category.name} should be numeric`
              ).toHaveText(/^\d+$/);
            }
          }
        );
      }
    );

    for (
      const category of
      productCatalogData.categories
    ) {
      test(
        `${category.testCaseId} - Verify selecting the ${category.name} category opens the category with product list`,
        async ({
          productCatalogPage,
        }) => {
          await test.step(
            `Select the ${category.name} category`,
            async () => {
              await productCatalogPage.selectCategory(
                category.name
              );
            }
          );

          await test.step(
            `Verify the product-list heading displays ${category.name}`,
            async () => {
              await expect(
                productCatalogPage.categoryHeading(
                  category.name
                ),
                `[${category.testCaseId}] The product-list heading should display ${category.name}`
              ).toBeVisible();
            }
          );

          await test.step(
            `Verify products are displayed under ${category.name}`,
            async () => {
              await expect(
                productCatalogPage.firstProductEntry(),
                `[${category.testCaseId}] At least one product should be displayed under ${category.name}`
              ).toBeVisible();
            }
          );
        }
      );
    }

    test(
      "TC_032 - Verify the Flat Screen TVs category count matches the number of listed products",
      async ({
        productCatalogPage,
      }) => {
        const categoryName =
          productCatalogData
            .countValidation
            .categoryName;

        const expectedCount =
          productCatalogData
            .countValidation
            .expectedCount;

        let displayedCount = 0;

        await test.step(
          `Verify ${categoryName} displays a count of ${expectedCount}`,
          async () => {
            displayedCount =
              await productCatalogPage
                .getDisplayedCategoryCount(
                  categoryName
                );

            expect(
              displayedCount,
              `[TC_032] The ${categoryName} category should display a product count of ${expectedCount}`
            ).toBe(expectedCount);
          }
        );

        await test.step(
          `Select the ${categoryName} category`,
          async () => {
            await productCatalogPage.selectCategory(
              categoryName
            );

            await expect(
              productCatalogPage.categoryHeading(
                categoryName
              ),
              `[TC_032] The ${categoryName} product-list view should be displayed`
            ).toBeVisible();
          }
        );

        await test.step(
          "Verify the displayed product count matches the number of listed products",
          async () => {
            await expect(
              productCatalogPage.productEntries,
              `[TC_032] The number of listed ${categoryName} products should match the displayed category count`
            ).toHaveCount(
              displayedCount
            );
          }
        );
      }
    );

    test(
      "TC_033 - Verify changing the selected category replaces the previous product list",
      async ({
        homePage,
        productCatalogPage,
      }) => {
        const firstCategory =
          productCatalogData
            .categorySwitch
            .firstCategory;

        const secondCategory =
          productCatalogData
            .categorySwitch
            .secondCategory;

        await test.step(
          `Select the ${firstCategory} category`,
          async () => {
            await productCatalogPage.selectCategory(
              firstCategory
            );

            await expect(
              productCatalogPage.categoryHeading(
                firstCategory
              ),
              `[TC_033] The ${firstCategory} product-list view should be displayed`
            ).toBeVisible();

            await expect(
              productCatalogPage.firstProductEntry(),
              `[TC_033] Products should be displayed under ${firstCategory}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Return to the Product Catalog category list",
          async () => {
            await productCatalogPage
              .returnToCategoryList();

            await expect(
              homePage.productCatalogHeading,
              "[TC_033] The Product Catalog category list should be displayed"
            ).toBeVisible();

            await expect(
              productCatalogPage.categoryRow(
                secondCategory
              ),
              `[TC_033] The ${secondCategory} category should be available`
            ).toBeVisible();
          }
        );

        await test.step(
          `Select ${secondCategory} and verify it replaces ${firstCategory}`,
          async () => {
            await productCatalogPage.selectCategory(
              secondCategory
            );

            await expect(
              productCatalogPage.categoryHeading(
                secondCategory
              ),
              `[TC_033] The ${secondCategory} product-list view should be displayed`
            ).toBeVisible();

            await expect(
              productCatalogPage.categoryHeading(
                firstCategory
              ),
              `[TC_033] The previous ${firstCategory} heading should no longer be visible`
            ).not.toBeVisible();

            await expect(
              productCatalogPage.firstProductEntry(),
              `[TC_033] Products should be displayed under ${secondCategory}`
            ).toBeVisible();
          }
        );
      }
    );
  }
);