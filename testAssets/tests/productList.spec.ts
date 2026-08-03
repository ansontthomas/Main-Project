import {
  test,
  expect,
} from "../pages/shoppingCartFixture";

import {
  productListData,
} from "../testData/productListData";

test.describe("REQ-005 | Product List @functional @list", () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.launchApplication();
  });

  test(
    "TC_044 - Verify a listed product displays its name, supplier, price, currency, and availability status",
    async ({
      productCatalogPage,
      productListPage,
    }) => {
      const product =
        productListData.availableProduct;

      await test.step(
        `Select the ${productListData.categoryName} category`,
        async () => {
          await productCatalogPage.selectCategory(
            productListData.categoryName
          );

          await expect(
            productCatalogPage.categoryHeading(
              productListData.categoryName
            ),
            `[TC_044] The ${productListData.categoryName} product list should be displayed`
          ).toBeVisible();
        }
      );

      await test.step(
        `Verify ${product.name} is displayed`,
        async () => {
          await expect(
            productListPage.productRow(product.name),
            `[TC_044] The product ${product.name} should be displayed`
          ).toBeVisible();
        }
      );

      await test.step(
        "Verify the product name",
        async () => {
          await expect(
            productListPage.productName(
              product.name
            ),
            `[TC_044] The product name should be ${product.name}`
          ).toBeVisible();
        }
      );

      await test.step(
        "Verify the product supplier",
        async () => {
          await expect(
            productListPage.productSupplier(
              product.name,
              product.supplier
            ),
            `[TC_044] The supplier should be ${product.supplier}`
          ).toBeVisible();
        }
      );

      await test.step(
        "Verify the product price",
        async () => {
          await expect(
            productListPage.productPrice(
              product.name,
              product.price
            ),
            `[TC_044] The product price should be ${product.price}`
          ).toBeVisible();
        }
      );

      await test.step(
        "Verify the product currency",
        async () => {
          await expect(
            productListPage.productCurrency(
              product.name,
              product.currency
            ),
            `[TC_044] The currency should be ${product.currency}`
          ).toBeVisible();
        }
      );

      await test.step(
        "Verify the availability status",
        async () => {
          await expect(
            productListPage.productStatus(
              product.name,
              product.status
            ),
            `[TC_044] The availability status should be ${product.status}`
          ).toBeVisible();
        }
      );
    }
  );

  test(
    "TC_045 - Verify an Out of Stock product is distinguishable from an Available product",
    async ({
      productCatalogPage,
      productListPage,
    }) => {
      const availableProduct =
        productListData.availableProduct;

      const outOfStockProduct =
        productListData.outOfStockProduct;

      await test.step(
        `Select the ${productListData.categoryName} category`,
        async () => {
          await productCatalogPage.selectCategory(
            productListData.categoryName
          );
        }
      );

      await test.step(
        "Verify the Available product status",
        async () => {
          await expect(
            productListPage.productRow(
              availableProduct.name
            ),
            `[TC_045] The Available product ${availableProduct.name} should be displayed`
          ).toBeVisible();

          await expect(
            productListPage.productStatus(
              availableProduct.name,
              availableProduct.status
            ),
            `[TC_045] ${availableProduct.name} should display the status ${availableProduct.status}`
          ).toBeVisible();
        }
      );

      await test.step(
        "Verify the Out of Stock product status",
        async () => {
          await expect(
            productListPage.productRow(
              outOfStockProduct.name
            ),
            `[TC_045] The Out of Stock product ${outOfStockProduct.name} should be displayed`
          ).toBeVisible();

          await expect(
            productListPage.productStatus(
              outOfStockProduct.name,
              outOfStockProduct.status
            ),
            `[TC_045] ${outOfStockProduct.name} should display the status ${outOfStockProduct.status}`
          ).toBeVisible();
        }
      );

      await test.step(
        "Verify the two availability statuses are distinguishable",
        async () => {
          const availableStatus = (
            await productListPage
              .productStatus(
                availableProduct.name,
                availableProduct.status
              )
              .innerText()
          ).trim();

          const outOfStockStatus = (
            await productListPage
              .productStatus(
                outOfStockProduct.name,
                outOfStockProduct.status
              )
              .innerText()
          ).trim();

          expect(
            outOfStockStatus,
            "[TC_045] The Out of Stock status should be distinguishable from the Available status"
          ).not.toBe(availableStatus);
        }
      );
    }
  );

  test(
    "TC_046 - Verify a Discontinued product is distinguishable from an Available product",
    async ({
      productCatalogPage,
      productListPage,
    }) => {
      const availableProduct =
        productListData.availableProduct;

      const discontinuedProduct =
        productListData.discontinuedProduct;

      await test.step(
        `Select the ${productListData.categoryName} category`,
        async () => {
          await productCatalogPage.selectCategory(
            productListData.categoryName
          );
        }
      );

      await test.step(
        "Verify the Available product status",
        async () => {
          await expect(
            productListPage.productStatus(
              availableProduct.name,
              availableProduct.status
            ),
            `[TC_046] ${availableProduct.name} should display the status ${availableProduct.status}`
          ).toBeVisible();
        }
      );

      await test.step(
        "Verify the Discontinued product status",
        async () => {
          await expect(
            productListPage.productRow(
              discontinuedProduct.name
            ),
            `[TC_046] The Discontinued product ${discontinuedProduct.name} should be displayed`
          ).toBeVisible();

          await expect(
            productListPage.productStatus(
              discontinuedProduct.name,
              discontinuedProduct.status
            ),
            `[TC_046] ${discontinuedProduct.name} should display the status ${discontinuedProduct.status}`
          ).toBeVisible();
        }
      );

      await test.step(
        "Verify the two availability statuses are distinguishable",
        async () => {
          const availableStatus = (
            await productListPage
              .productStatus(
                availableProduct.name,
                availableProduct.status
              )
              .innerText()
          ).trim();

          const discontinuedStatus = (
            await productListPage
              .productStatus(
                discontinuedProduct.name,
                discontinuedProduct.status
              )
              .innerText()
          ).trim();

          expect(
            discontinuedStatus,
            "[TC_046] The Discontinued status should be distinguishable from the Available status"
          ).not.toBe(availableStatus);
        }
      );
    }
  );

  test(
    "TC_047 - Verify selecting a listed product opens the matching product-detail view",
    async ({
      productCatalogPage,
      productListPage,
      productDetailsPage,
    }) => {
      const expectedProductName =
        productListData.availableProduct.name;

      let recordedProductName = "";

      await test.step(
        `Select the ${productListData.categoryName} category`,
        async () => {
          await productCatalogPage.selectCategory(
            productListData.categoryName
          );
        }
      );

      await test.step(
        "Record the displayed product name",
        async () => {
          recordedProductName =
            await productListPage
              .getDisplayedProductName(
                expectedProductName
              );

          expect(
            recordedProductName,
            `[TC_047] The recorded product name should be ${expectedProductName}`
          ).toBe(expectedProductName);
        }
      );

      await test.step(
        `Select ${expectedProductName}`,
        async () => {
          await productListPage.selectProduct(
            recordedProductName
          );
        }
      );

      await test.step(
        "Verify Product Details displays the recorded product name",
        async () => {
          await expect(
            productDetailsPage.productName(
              recordedProductName
            ),
            `[TC_047] Product Details should display ${recordedProductName}`
          ).toBeVisible();
        }
      );
    }
  );

  test(
    "TC_048 - Verify the Compare action is available for a product that supports comparison",
    async ({
      productCatalogPage,
      productListPage,
    }) => {
      const productName =
        productListData.availableProduct.name;

      await test.step(
        `Select the ${productListData.categoryName} category`,
        async () => {
          await productCatalogPage.selectCategory(
            productListData.categoryName
          );
        }
      );

      await test.step(
        `Verify ${productName} is displayed`,
        async () => {
          await expect(
            productListPage.productRow(productName),
            `[TC_048] The product ${productName} should be displayed`
          ).toBeVisible();
        }
      );

      await test.step(
        "Verify the Compare action is available",
        async () => {
          await expect(
            productListPage.compareAction(
              productName
            ),
            `[TC_048] The Compare action should be visible for ${productName}`
          ).toBeVisible();

          await expect(
            productListPage.compareAction(
              productName
            ),
            `[TC_048] The Compare action should be enabled for ${productName}`
          ).toBeEnabled();
        }
      );
    }
  );
});