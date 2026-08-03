import {
  test,
  expect,
} from "../pages/shoppingCartFixture";

import addToCartData from "../testData/addToCartData";
import {
    buildAddedToCartMessage,
} from "../../helper/messageUtility";



test.describe(
  "REQ-009 | Add to Cart @functional @addtocart",
  () => {
    test.beforeEach(
      async ({
        homePage,
      }) => {
        await test.step(
          "Launch the SAPUI5 Shopping Cart application",
          async () => {
            await homePage
              .launchApplication();

            await expect(
              homePage.welcomeHeading,
              "[Add to Cart] The Shopping Cart application should be displayed"
            ).toBeVisible();
          }
        );
      }
    );

    test(
      "TC_091 - Verify a single Available product can be added to the shopping cart",
      async ({
        productCatalogPage,
        productListPage,
        productDetailsPage,
        shoppingCartPage,
      }) => {
        const product =
          addToCartData.products
            .portableDvdPlayer;

        await test.step(
          "Open the Accessories category",
          async () => {
            await productCatalogPage
              .selectCategory(
                addToCartData
                  .categories.accessories
              );

            await expect(
              productCatalogPage
                .categoryHeading(
                  addToCartData
                    .categories.accessories
                ),
              "[TC_091] The Accessories product list should be displayed"
            ).toBeVisible();
          }
        );

        await test.step(
          `Select the Available product ${product.name}`,
          async () => {
            await productListPage
              .selectProduct(
                product.name
              );

            await expect(
              productDetailsPage
                .productName(
                  product.name
                ),
              `[TC_091] The Product Details view should be displayed for ${product.name}`
            ).toBeVisible();

            await expect(
              productDetailsPage
                .productStatus(
                  product.name,
                  product.status
                ),
              `[TC_091] ${product.name} should be displayed as ${product.status}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Select the Add to Cart button",
          async () => {
            await productDetailsPage
              .addProductToCart();
          }
        );

        await test.step(
          "Review the product-added confirmation message",
          async () => {
            const expectedMessage =
              buildAddedToCartMessage(
                product.name
              );

            await expect(
              shoppingCartPage
                .addedToCartMessage(
                  expectedMessage
                ),
              `[TC_091] A confirmation message should indicate that ${product.name} was added to the shopping cart`
            ).toBeVisible();
          }
        );

        await test.step(
          "Select the shopping cart icon",
          async () => {
            await shoppingCartPage
              .openShoppingCart();

            await expect(
              shoppingCartPage
                .cartPageHeading,
              "[TC_091] The Shopping Cart view should be displayed"
            ).toHaveText(
              addToCartData
                .cart.shoppingCartHeading
            );
          }
        );

        await test.step(
          "Review the product entry in the Items in Shopping Cart section",
          async () => {
            await expect(
              shoppingCartPage
                .cartSectionHeading,
              "[TC_091] The Items in Shopping Cart section should be displayed"
            ).toBeVisible();

            await expect(
              shoppingCartPage
                .cartProductName(
                  product.name
                ),
              `[TC_091] ${product.name} should be displayed in the shopping cart`
            ).toBeVisible();
          }
        );

        await test.step(
          "Review the quantity displayed for the product",
          async () => {
            await expect(
              shoppingCartPage
                .cartProductQuantity(
                  product.name,
                  addToCartData
                    .cart.quantities.one
                ),
              `[TC_091] The quantity of ${product.name} should be displayed as 1 x`
            ).toBeVisible();
          }
        );
      }
    );

    test(
      "TC_092 - Verify adding the same Available product again increases its quantity in the existing cart entry",
      async ({
        productCatalogPage,
        productListPage,
        productDetailsPage,
        shoppingCartPage,
      }) => {
        const product =
          addToCartData.products
            .flatWatch;

        const expectedMessage =
          buildAddedToCartMessage(
            product.name
          );

        await test.step(
          "Open the Flat Screen TVs category",
          async () => {
            await productCatalogPage
              .selectCategory(
                addToCartData
                  .categories
                  .flatScreenTvs
              );

            await expect(
              productCatalogPage
                .categoryHeading(
                  addToCartData
                    .categories
                    .flatScreenTvs
                ),
              "[TC_092] The Flat Screen TVs product list should be displayed"
            ).toBeVisible();
          }
        );

        await test.step(
          `Select ${product.name}`,
          async () => {
            await productListPage
              .selectProduct(
                product.name
              );

            await expect(
              productDetailsPage
                .productName(
                  product.name
                ),
              `[TC_092] The Product Details view should be displayed for ${product.name}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Select the Add to Cart button",
          async () => {
            await productDetailsPage
              .addProductToCart();
          }
        );

        await test.step(
          "Review the first product-added confirmation message",
          async () => {
            await expect(
              shoppingCartPage
                .addedToCartMessage(
                  expectedMessage
                ),
              `[TC_092] The first confirmation message should indicate that ${product.name} was added`
            ).toBeVisible();

            await shoppingCartPage
              .addedToCartMessage(
                expectedMessage
              )
              .waitFor({
                state: "hidden",
              });
          }
        );

        await test.step(
          "Select the Add to Cart button again",
          async () => {
            await productDetailsPage
              .addProductToCart();
          }
        );

        await test.step(
          "Review the second product-added confirmation message",
          async () => {
            await expect(
              shoppingCartPage
                .addedToCartMessage(
                  expectedMessage
                ),
              `[TC_092] The second confirmation message should indicate that another quantity of ${product.name} was added`
            ).toBeVisible();
          }
        );

        await test.step(
          "Select the shopping cart icon",
          async () => {
            await shoppingCartPage
              .openShoppingCart();
          }
        );

        await test.step(
          "Review the number of cart entries displayed for the product",
          async () => {
            await expect(
              shoppingCartPage
                .cartProductRow(
                  product.name
                ),
              `[TC_092] ${product.name} should be displayed as one cart entry instead of a duplicate entry`
            ).toHaveCount(1);
          }
        );

        await test.step(
          "Review the quantity displayed for the product",
          async () => {
            await expect(
              shoppingCartPage
                .cartProductQuantity(
                  product.name,
                  addToCartData
                    .cart.quantities.two
                ),
              `[TC_092] The quantity of ${product.name} should be displayed as 2 x`
            ).toBeVisible();
          }
        );
      }
    );

    test(
      "TC_093 - Verify different Available products added from different categories are retained together in the shopping cart",
      async ({
        homePage,
        productCatalogPage,
        productListPage,
        productDetailsPage,
        shoppingCartPage,
      }) => {
        const firstProduct =
          addToCartData.products
            .portableDvdPlayer;

        const secondProduct =
          addToCartData.products
            .flatWatch;

        await test.step(
          "Open the Accessories category",
          async () => {
            await productCatalogPage
              .selectCategory(
                addToCartData
                  .categories.accessories
              );

            await expect(
              productCatalogPage
                .categoryHeading(
                  addToCartData
                    .categories.accessories
                ),
              "[TC_093] The Accessories product list should be displayed"
            ).toBeVisible();
          }
        );

        await test.step(
          `Select ${firstProduct.name}`,
          async () => {
            await productListPage
              .selectProduct(
                firstProduct.name
              );

            await expect(
              productDetailsPage
                .productName(
                  firstProduct.name
                ),
              `[TC_093] The Product Details view should be displayed for ${firstProduct.name}`
            ).toBeVisible();
          }
        );

        await test.step(
          `Add ${firstProduct.name} to the shopping cart`,
          async () => {
            await productDetailsPage
              .addProductToCart();

            await expect(
              shoppingCartPage
                .addedToCartMessage(
                  buildAddedToCartMessage(
                    firstProduct.name
                  )
                ),
              `[TC_093] ${firstProduct.name} should be added to the shopping cart`
            ).toBeVisible();
          }
        );

        await test.step(
          "Select the Back button displayed beside the category name",
          async () => {
            await productCatalogPage
              .returnToCategoryList();

            await expect(
              homePage
                .productCatalogHeading,
              "[TC_093] The Product Catalog should be displayed after selecting Back"
            ).toBeVisible();
          }
        );

        await test.step(
          "Open the Flat Screen TVs category",
          async () => {
            await productCatalogPage
              .selectCategory(
                addToCartData
                  .categories
                  .flatScreenTvs
              );

            await expect(
              productCatalogPage
                .categoryHeading(
                  addToCartData
                    .categories
                    .flatScreenTvs
                ),
              "[TC_093] The Flat Screen TVs product list should be displayed"
            ).toBeVisible();
          }
        );

        await test.step(
          `Select ${secondProduct.name}`,
          async () => {
            await productListPage
              .selectProduct(
                secondProduct.name
              );

            await expect(
              productDetailsPage
                .productName(
                  secondProduct.name
                ),
              `[TC_093] The Product Details view should be displayed for ${secondProduct.name}`
            ).toBeVisible();
          }
        );

        await test.step(
          `Add ${secondProduct.name} to the shopping cart`,
          async () => {
            await productDetailsPage
              .addProductToCart();

            await expect(
              shoppingCartPage
                .addedToCartMessage(
                  buildAddedToCartMessage(
                    secondProduct.name
                  )
                ),
              `[TC_093] ${secondProduct.name} should be added to the shopping cart`
            ).toBeVisible();
          }
        );

        await test.step(
          "Select the shopping cart icon",
          async () => {
            await shoppingCartPage
              .openShoppingCart();
          }
        );

        await test.step(
          "Review the entries in the Items in Shopping Cart section",
          async () => {
            await expect(
              shoppingCartPage
                .cartProductRow(
                  firstProduct.name
                ),
              `[TC_093] ${firstProduct.name} should be displayed as a separate cart entry`
            ).toHaveCount(1);

            await expect(
              shoppingCartPage
                .cartProductRow(
                  secondProduct.name
                ),
              `[TC_093] ${secondProduct.name} should be displayed as a separate cart entry`
            ).toHaveCount(1);

            const displayedProducts =
              await shoppingCartPage
                .getDisplayedCartProductNames();

            expect(
              displayedProducts,
              "[TC_093] The shopping cart should retain both products added from different categories"
            ).toEqual(
              expect.arrayContaining([
                firstProduct.name,
                secondProduct.name,
              ])
            );
          }
        );
      }
    );

    test(
      "TC_094 - Verify an Out of Stock product can be added after confirming delayed shipment",
      async ({
        productCatalogPage,
        productListPage,
        productDetailsPage,
        shoppingCartPage,
      }) => {
        const product =
          addToCartData.products
            .widescreenDvdPlayer;

        await test.step(
          "Open the Accessories category",
          async () => {
            await productCatalogPage
              .selectCategory(
                addToCartData
                  .categories.accessories
              );
          }
        );

        await test.step(
          `Select the Out of Stock product ${product.name}`,
          async () => {
            await productListPage
              .selectProduct(
                product.name
              );

            await expect(
              productDetailsPage
                .productName(
                  product.name
                ),
              `[TC_094] The Product Details view should be displayed for ${product.name}`
            ).toBeVisible();

            await expect(
              productDetailsPage
                .productStatus(
                  product.name,
                  product.status
                ),
              `[TC_094] ${product.name} should be displayed as ${product.status}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Select the Add to Cart button",
          async () => {
            await productDetailsPage
              .addProductToCart();

            await expect(
              shoppingCartPage
                .visibleAlertDialog,
              "[TC_094] A delayed-shipment confirmation dialog should be displayed"
            ).toBeVisible();
          }
        );

        await test.step(
          "Review the delayed-shipment confirmation message",
          async () => {
            await expect(
              shoppingCartPage
                .dialogMessage(
                  addToCartData
                    .dialogs
                    .outOfStockMessage
                ),
              "[TC_094] The message should explain that the product is Out of Stock and will be shipped when available"
            ).toBeVisible();
          }
        );

        await test.step(
          "Select OK",
          async () => {
            await shoppingCartPage
              .selectDialogAction(
                addToCartData
                  .dialogs.buttons.ok
              );

            await expect(
              shoppingCartPage
                .visibleAlertDialog,
              "[TC_094] The delayed-shipment dialog should close after selecting OK"
            ).toBeHidden();
          }
        );

        await test.step(
          "Review the product-added confirmation message",
          async () => {
            await expect(
              shoppingCartPage
                .addedToCartMessage(
                  buildAddedToCartMessage(
                    product.name
                  )
                ),
              `[TC_094] A confirmation message should indicate that ${product.name} was added`
            ).toBeVisible();
          }
        );

        await test.step(
          "Select the shopping cart icon",
          async () => {
            await shoppingCartPage
              .openShoppingCart();
          }
        );

        await test.step(
          "Review the product entry in the Items in Shopping Cart section",
          async () => {
            await expect(
              shoppingCartPage
                .cartProductName(
                  product.name
                ),
              `[TC_094] The Out of Stock product ${product.name} should be displayed in the shopping cart`
            ).toBeVisible();

            await expect(
              shoppingCartPage
                .cartProductStatus(
                  product.name,
                  product.status
                ),
              `[TC_094] ${product.name} should retain the status ${product.status} in the shopping cart`
            ).toBeVisible();
          }
        );

        await test.step(
          "Review the quantity displayed for the product",
          async () => {
            await expect(
              shoppingCartPage
                .cartProductQuantity(
                  product.name,
                  addToCartData
                    .cart.quantities.one
                ),
              `[TC_094] The quantity of ${product.name} should be displayed as 1 x`
            ).toBeVisible();
          }
        );
      }
    );

    test(
      "TC_095 - Verify an Out of Stock product is not added when delayed shipment is cancelled",
      async ({
        productCatalogPage,
        productListPage,
        productDetailsPage,
        shoppingCartPage,
      }) => {
        const product =
          addToCartData.products
            .widescreenDvdPlayer;

        await test.step(
          "Open the Accessories category and select the Out of Stock product",
          async () => {
            await productCatalogPage
              .selectCategory(
                addToCartData
                  .categories.accessories
              );

            await productListPage
              .selectProduct(
                product.name
              );

            await expect(
              productDetailsPage
                .productName(
                  product.name
                ),
              `[TC_095] The Product Details view should be displayed for ${product.name}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Select the Add to Cart button",
          async () => {
            await productDetailsPage
              .addProductToCart();

            await expect(
              shoppingCartPage
                .visibleAlertDialog,
              "[TC_095] A delayed-shipment confirmation dialog should be displayed"
            ).toBeVisible();
          }
        );

        await test.step(
          "Select Cancel",
          async () => {
            await shoppingCartPage
              .selectDialogAction(
                addToCartData
                  .dialogs.buttons.cancel
              );

            await expect(
              shoppingCartPage
                .visibleAlertDialog,
              "[TC_095] The delayed-shipment dialog should close without adding the product"
            ).toBeHidden();
          }
        );

        await test.step(
          "Select the shopping cart icon",
          async () => {
            await shoppingCartPage
              .openShoppingCart();
          }
        );

        await test.step(
          "Review the Items in Shopping Cart section",
          async () => {
            await expect(
              shoppingCartPage
                .emptyCartMessage,
              "[TC_095] The shopping cart should remain empty after cancelling the delayed shipment"
            ).toBeVisible();

            await expect(
              shoppingCartPage
                .cartProductRow(
                  product.name
                ),
              `[TC_095] The cancelled Out of Stock product ${product.name} should not be displayed in the shopping cart`
            ).toHaveCount(0);
          }
        );
      }
    );

    test(
      "TC_096 - Verify adding the same Out of Stock product again increases its quantity after repeated confirmation",
      async ({
        productCatalogPage,
        productListPage,
        productDetailsPage,
        shoppingCartPage,
      }) => {
        const product =
          addToCartData.products
            .widescreenDvdPlayer;

        await test.step(
          "Open the Accessories category and select the Out of Stock product",
          async () => {
            await productCatalogPage
              .selectCategory(
                addToCartData
                  .categories.accessories
              );

            await productListPage
              .selectProduct(
                product.name
              );

            await expect(
              productDetailsPage
                .productName(
                  product.name
                ),
              `[TC_096] The Product Details view should be displayed for ${product.name}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Select the Add to Cart button",
          async () => {
            await productDetailsPage
              .addProductToCart();

            await expect(
              shoppingCartPage
                .visibleAlertDialog,
              "[TC_096] The first delayed-shipment confirmation dialog should be displayed"
            ).toBeVisible();
          }
        );

        await test.step(
          "Select OK",
          async () => {
            await shoppingCartPage
              .selectDialogAction(
                addToCartData
                  .dialogs.buttons.ok
              );

            await expect(
              shoppingCartPage
                .visibleAlertDialog,
              "[TC_096] The first delayed-shipment confirmation should close"
            ).toBeHidden();
          }
        );

        await test.step(
          "Select the Add to Cart button again",
          async () => {
            await productDetailsPage
              .addProductToCart();

            await expect(
              shoppingCartPage
                .visibleAlertDialog,
              "[TC_096] The delayed-shipment confirmation dialog should be displayed again"
            ).toBeVisible();
          }
        );

        await test.step(
          "Select OK again",
          async () => {
            await shoppingCartPage
              .selectDialogAction(
                addToCartData
                  .dialogs.buttons.ok
              );

            await expect(
              shoppingCartPage
                .visibleAlertDialog,
              "[TC_096] The second delayed-shipment confirmation should close"
            ).toBeHidden();
          }
        );

        await test.step(
          "Select the shopping cart icon",
          async () => {
            await shoppingCartPage
              .openShoppingCart();
          }
        );

        await test.step(
          "Review the number of cart entries displayed for the product",
          async () => {
            await expect(
              shoppingCartPage
                .cartProductRow(
                  product.name
                ),
              `[TC_096] ${product.name} should be displayed as one cart entry instead of a duplicate`
            ).toHaveCount(1);
          }
        );

        await test.step(
          "Review the quantity displayed for the product",
          async () => {
            await expect(
              shoppingCartPage
                .cartProductQuantity(
                  product.name,
                  addToCartData
                    .cart.quantities.two
                ),
              `[TC_096] The quantity of ${product.name} should be displayed as 2 x`
            ).toBeVisible();
          }
        );
      }
    );

    test(
      "TC_097 - Verify a Discontinued product cannot be added to the shopping cart",
      async ({
        productCatalogPage,
        productListPage,
        productDetailsPage,
        shoppingCartPage,
      }) => {
        const product =
          addToCartData.products
            .cableKit;

        await test.step(
          "Open the Accessories category and select the Discontinued product",
          async () => {
            await productCatalogPage
              .selectCategory(
                addToCartData
                  .categories.accessories
              );

            await productListPage
              .selectProduct(
                product.name
              );

            await expect(
              productDetailsPage
                .productName(
                  product.name
                ),
              `[TC_097] The Product Details view should be displayed for ${product.name}`
            ).toBeVisible();

            await expect(
              productDetailsPage
                .productStatus(
                  product.name,
                  product.status
                ),
              `[TC_097] ${product.name} should be displayed as ${product.status}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Select the Add to Cart button",
          async () => {
            await productDetailsPage
              .addProductToCart();

            await expect(
              shoppingCartPage
                .visibleAlertDialog,
              "[TC_097] A discontinued-product message should be displayed"
            ).toBeVisible();
          }
        );

        await test.step(
          "Review the discontinued-product message",
          async () => {
            await expect(
              shoppingCartPage
                .dialogMessage(
                  addToCartData
                    .dialogs
                    .discontinuedMessage
                ),
              "[TC_097] The message should explain that the Discontinued product cannot be ordered"
            ).toBeVisible();
          }
        );

        await test.step(
          "Select Close",
          async () => {
            await shoppingCartPage
              .selectDialogAction(
                addToCartData
                  .dialogs.buttons.close
              );

            await expect(
              shoppingCartPage
                .visibleAlertDialog,
              "[TC_097] The discontinued-product message should close"
            ).toBeHidden();
          }
        );

        await test.step(
          "Select the shopping cart icon",
          async () => {
            await shoppingCartPage
              .openShoppingCart();
          }
        );

        await test.step(
          "Review the Items in Shopping Cart section",
          async () => {
            await expect(
              shoppingCartPage
                .emptyCartMessage,
              "[TC_097] The shopping cart should remain empty"
            ).toBeVisible();

            await expect(
              shoppingCartPage
                .cartProductRow(
                  product.name
                ),
              `[TC_097] The Discontinued product ${product.name} should not be displayed in the shopping cart`
            ).toHaveCount(0);
          }
        );
      }
    );

    test(
      "TC_098 - Verify Available and Out of Stock products are retained together in the shopping cart",
      async ({
        homePage,
        productCatalogPage,
        productListPage,
        productDetailsPage,
        shoppingCartPage,
      }) => {
        const availableProduct =
          addToCartData.products
            .flatWatch;

        const outOfStockProduct =
          addToCartData.products
            .widescreenDvdPlayer;

        await test.step(
          "Open the Flat Screen TVs category",
          async () => {
            await productCatalogPage
              .selectCategory(
                addToCartData
                  .categories
                  .flatScreenTvs
              );

            await expect(
              productCatalogPage
                .categoryHeading(
                  addToCartData
                    .categories
                    .flatScreenTvs
                ),
              "[TC_098] The Flat Screen TVs product list should be displayed"
            ).toBeVisible();
          }
        );

        await test.step(
          `Select and add ${availableProduct.name}`,
          async () => {
            await productListPage
              .selectProduct(
                availableProduct.name
              );

            await expect(
              productDetailsPage
                .productName(
                  availableProduct.name
                ),
              `[TC_098] The Product Details view should be displayed for ${availableProduct.name}`
            ).toBeVisible();

            await productDetailsPage
              .addProductToCart();
          }
        );

        await test.step(
          "Select Back and return to the Product Catalog",
          async () => {
            await productCatalogPage
              .returnToCategoryList();

            await expect(
              homePage
                .productCatalogHeading,
              "[TC_098] The Product Catalog should be displayed"
            ).toBeVisible();
          }
        );

        await test.step(
          "Open the Accessories category",
          async () => {
            await productCatalogPage
              .selectCategory(
                addToCartData
                  .categories.accessories
              );

            await expect(
              productCatalogPage
                .categoryHeading(
                  addToCartData
                    .categories.accessories
                ),
              "[TC_098] The Accessories product list should be displayed"
            ).toBeVisible();
          }
        );

        await test.step(
          `Select the Out of Stock product ${outOfStockProduct.name}`,
          async () => {
            await productListPage
              .selectProduct(
                outOfStockProduct.name
              );

            await expect(
              productDetailsPage
                .productName(
                  outOfStockProduct.name
                ),
              `[TC_098] The Product Details view should be displayed for ${outOfStockProduct.name}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Select Add to Cart and confirm the delayed shipment",
          async () => {
            await productDetailsPage
              .addProductToCart();

            await expect(
              shoppingCartPage
                .visibleAlertDialog,
              "[TC_098] The delayed-shipment confirmation dialog should be displayed"
            ).toBeVisible();

            await shoppingCartPage
              .selectDialogAction(
                addToCartData
                  .dialogs.buttons.ok
              );
          }
        );

        await test.step(
          "Select the shopping cart icon",
          async () => {
            await shoppingCartPage
              .openShoppingCart();
          }
        );

        await test.step(
          "Review the entries in the Items in Shopping Cart section",
          async () => {
            await expect(
              shoppingCartPage
                .cartProductRow(
                  availableProduct.name
                ),
              `[TC_098] The Available product ${availableProduct.name} should be displayed in the shopping cart`
            ).toHaveCount(1);

            await expect(
              shoppingCartPage
                .cartProductRow(
                  outOfStockProduct.name
                ),
              `[TC_098] The Out of Stock product ${outOfStockProduct.name} should be displayed as a separate cart entry`
            ).toHaveCount(1);
          }
        );

        await test.step(
          `Review the availability status of ${availableProduct.name}`,
          async () => {
            await expect(
              shoppingCartPage
                .cartProductStatus(
                  availableProduct.name,
                  availableProduct.status
                ),
              `[TC_098] ${availableProduct.name} should be displayed as ${availableProduct.status}`
            ).toBeVisible();
          }
        );

        await test.step(
          `Review the availability status of ${outOfStockProduct.name}`,
          async () => {
            await expect(
              shoppingCartPage
                .cartProductStatus(
                  outOfStockProduct.name,
                  outOfStockProduct.status
                ),
              `[TC_098] ${outOfStockProduct.name} should be displayed as ${outOfStockProduct.status}`
            ).toBeVisible();
          }
        );
      }
    );

    test(
      "TC_099 - Verify an Available product can be added directly from the Recently Viewed Items section",
      async ({
        homePage,
        shoppingCartPage,
      }) => {
        const product =
          addToCartData.products
            .recentlyViewed;

        await test.step(
          `Select the Add to Shopping Cart icon for ${product.name}`,
          async () => {
            await expect(
              homePage
                .recentlyViewedProductStatus(
                  product.name,
                  product.status
                ),
              `[TC_099] ${product.name} should be displayed as ${product.status} under Recently Viewed Items`
            ).toBeVisible();

            await homePage
              .addRecentlyViewedProductToCart(
                product.name
              );
          }
        );

        await test.step(
          "Review the product-added confirmation message",
          async () => {
            await expect(
              shoppingCartPage
                .addedToCartMessage(
                  buildAddedToCartMessage(
                    product.name
                  )
                ),
              `[TC_099] A confirmation message should indicate that ${product.name} was added to the shopping cart`
            ).toBeVisible();
          }
        );

        await test.step(
          "Select the shopping cart icon",
          async () => {
            await shoppingCartPage
              .openShoppingCart();
          }
        );

        await test.step(
          "Review the product entry in the Items in Shopping Cart section",
          async () => {
            await expect(
              shoppingCartPage
                .cartProductName(
                  product.name
                ),
              `[TC_099] ${product.name} should be displayed in the Items in Shopping Cart section`
            ).toBeVisible();
          }
        );

        await test.step(
          "Review the quantity displayed for the product",
          async () => {
            await expect(
              shoppingCartPage
                .cartProductQuantity(
                  product.name,
                  addToCartData
                    .cart.quantities.one
                ),
              `[TC_099] The quantity of ${product.name} should be displayed as 1 x`
            ).toBeVisible();
          }
        );
      }
    );

    test(
      "TC_100 - Verify an Available product can be added directly from the Promoted Items section",
      async ({
        homePage,
        shoppingCartPage,
      }) => {
        let promotedProductName = "";

await test.step(
  "Identify an Available product displayed under Promoted Items",
  async () => {
    const productCard =
      homePage
        .firstAvailablePromotedProductCard();

    await expect(
      productCard,
      "[TC_100] At least one Available promoted product should be displayed"
    ).toBeVisible();

    await expect(
      homePage.homeProductStatus(
        productCard,
        "Available"
      ),
      "[TC_100] The identified promoted product should have the status Available"
    ).toBeVisible();
  }
);

        await test.step(
          "Select the Add to Shopping Cart icon for the identified product",
          async () => {
            promotedProductName =
              await homePage
                .addFirstAvailablePromotedProductToCart();

            expect(
              promotedProductName,
              "[TC_100] The name of the selected Available promoted product should be captured"
            ).not.toBe("");
          }
        );

        await test.step(
          "Review the product-added confirmation message",
          async () => {
            await expect(
              shoppingCartPage
                .addedToCartMessage(
                  buildAddedToCartMessage(
                    promotedProductName
                  )
                ),
              `[TC_100] A confirmation message should contain the selected promoted product name ${promotedProductName}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Select the shopping cart icon",
          async () => {
            await shoppingCartPage
              .openShoppingCart();
          }
        );

        await test.step(
          "Review the product entry in the Items in Shopping Cart section",
          async () => {
            await expect(
              shoppingCartPage
                .cartProductName(
                  promotedProductName
                ),
              `[TC_100] The product ${promotedProductName} added from Promoted Items should be displayed in the shopping cart`
            ).toBeVisible();
          }
        );

        await test.step(
          "Review the quantity displayed for the product",
          async () => {
            await expect(
              shoppingCartPage
                .cartProductQuantity(
                  promotedProductName,
                  addToCartData
                    .cart.quantities.one
                ),
              `[TC_100] The quantity of ${promotedProductName} should be displayed as 1 x`
            ).toBeVisible();
          }
        );
      }
    );

    test(
      "TC_101 - Verify an Available product can be added directly from the Favorites section",
      async ({
        homePage,
        shoppingCartPage,
      }) => {
        const product =
          addToCartData.products
            .favorite;

        await test.step(
          `Select the Add to Shopping Cart icon for ${product.name}`,
          async () => {
            await expect(
              homePage
                .favoriteProductStatus(
                  product.name,
                  product.status
                ),
              `[TC_101] ${product.name} should be displayed as ${product.status} under Favorites`
            ).toBeVisible();

            await homePage
              .addFavoriteProductToCart(
                product.name
              );
          }
        );

        await test.step(
          "Review the product-added confirmation message",
          async () => {
            await expect(
              shoppingCartPage
                .addedToCartMessage(
                  buildAddedToCartMessage(
                    product.name
                  )
                ),
              `[TC_101] A confirmation message should indicate that ${product.name} was added to the shopping cart`
            ).toBeVisible();
          }
        );

        await test.step(
          "Select the shopping cart icon",
          async () => {
            await shoppingCartPage
              .openShoppingCart();
          }
        );

        await test.step(
          "Review the product entry in the Items in Shopping Cart section",
          async () => {
            await expect(
              shoppingCartPage
                .cartProductName(
                  product.name
                ),
              `[TC_101] ${product.name} should be displayed in the Items in Shopping Cart section`
            ).toBeVisible();
          }
        );

        await test.step(
          "Review the quantity displayed for the product",
          async () => {
            await expect(
              shoppingCartPage
                .cartProductQuantity(
                  product.name,
                  addToCartData
                    .cart.quantities.one
                ),
              `[TC_101] The quantity of ${product.name} should be displayed as 1 x`
            ).toBeVisible();
          }
        );
      }
    );
  }
);