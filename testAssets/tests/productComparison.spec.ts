import {
  test,
  expect,
} from "../pages/shoppingCartFixture";

import productComparisonData from "../testData/productComparisonData";

test.describe(
  "REQ-008 | Product Comparison @functional @comparison",
  () => {
    test.beforeEach(
      async ({
        homePage,
        productCatalogPage,
        productListPage,
      }) => {
        await test.step(
          "Launch the SAPUI5 Shopping Cart application",
          async () => {
            await homePage.launchApplication();
          }
        );

        await test.step(
          "Open the Accessories product list",
          async () => {
            await productCatalogPage.selectCategory(
              productComparisonData
                .categories.accessories
            );

            await productListPage
              .categoryProductList
              .waitFor({
                state: "visible",
              });

            await productListPage
              .productRows
              .first()
              .waitFor({
                state: "visible",
              });
          }
        );
      }
    );

    test(
      "TC_079 - Verify selecting Compare adds the chosen product to the Product Comparison view",
      async ({
        comparisonWorkflowHelper,
        productComparisonPage,
      }) => {
        const product =
          productComparisonData.products
            .portableDvdPlayer;

        await test.step(
          `Select Compare for ${product.name}`,
          async () => {
            await comparisonWorkflowHelper
              .addProductToComparison(
                product
              );
          }
        );

        await test.step(
          "Verify the selected product is added and the Product Comparison view is displayed",
          async () => {
            await expect(
              productComparisonPage.pageHeading,
              "[TC_079] The Product Comparison view should be displayed"
            ).toBeVisible();

            await expect(
              productComparisonPage.comparisonCard(
                product.name,
                product.code
              ),
              `[TC_079] The comparison card for ${product.name} should be displayed`
            ).toBeVisible();

            await expect(
              productComparisonPage.comparisonCards,
              "[TC_079] One comparison card should be displayed"
            ).toHaveCount(1);
          }
        );

        await test.step(
          "Review the product name displayed in the comparison card",
          async () => {
            await expect(
              productComparisonPage
                .comparisonCardHeader(
                  product.name,
                  product.code
                ),
              `[TC_079] The comparison card should display the product name as ${product.name}`
            ).toContainText(product.name);
          }
        );

        await test.step(
          "Review the product code displayed in the comparison card",
          async () => {
            await expect(
              productComparisonPage
                .comparisonCardHeader(
                  product.name,
                  product.code
                ),
              `[TC_079] The comparison card should display the product code as ${product.code}`
            ).toContainText(product.code);
          }
        );

        await test.step(
          "Review the comparison guidance displayed beside the selected product",
          async () => {
            await expect(
              productComparisonPage.guidancePanel,
              "[TC_079] The product-comparison guidance panel should be displayed"
            ).toBeVisible();

            await expect(
              productComparisonPage.guidanceHeading,
              "[TC_079] The How to Compare Products heading should be displayed"
            ).toBeVisible();

            await expect(
              productComparisonPage
                .guidanceInstruction(
                  productComparisonData
                    .page.guidance.add
                ),
              "[TC_079] The guidance for adding products should be displayed"
            ).toBeVisible();

            await expect(
              productComparisonPage
                .guidanceInstruction(
                  productComparisonData
                    .page.guidance.compare
                ),
              "[TC_079] The guidance for comparing products should be displayed"
            ).toBeVisible();

            await expect(
              productComparisonPage
                .guidanceInstruction(
                  productComparisonData
                    .page.guidance.remove
                ),
              "[TC_079] The guidance for removing products should be displayed"
            ).toBeVisible();
          }
        );
      }
    );

    test(
      "TC_080 - Verify two products selected from the same category are displayed side by side",
      async ({
        comparisonWorkflowHelper,
        productComparisonPage,
      }) => {
        const firstProduct =
          productComparisonData.products
            .portableDvdPlayer;

        const secondProduct =
          productComparisonData.products
            .widescreenDvdPlayer;

        await test.step(
          `Select Compare for ${firstProduct.name}`,
          async () => {
            await comparisonWorkflowHelper
              .addProductToComparison(
                firstProduct
              );

            await expect(
              productComparisonPage
                .comparisonCard(
                  firstProduct.name,
                  firstProduct.code
                ),
              `[TC_080] The first selected product ${firstProduct.name} should be added to the comparison`
            ).toBeVisible();
          }
        );

        await test.step(
          `Select Compare for ${secondProduct.name}`,
          async () => {
            await comparisonWorkflowHelper
              .addProductToComparison(
                secondProduct
              );

            await expect(
              productComparisonPage
                .comparisonCard(
                  secondProduct.name,
                  secondProduct.code
                ),
              `[TC_080] The second selected product ${secondProduct.name} should be added to the existing comparison`
            ).toBeVisible();
          }
        );

        await test.step(
          "Review the comparison cards displayed in the Product Comparison view",
          async () => {
            await expect(
              productComparisonPage.comparisonCards,
              "[TC_080] Two comparison cards should be displayed"
            ).toHaveCount(
              productComparisonData
                .page
                .maximumComparisonCards
            );

            const displayedHeaders =
              await productComparisonPage
                .getDisplayedComparisonHeaders();

            expect(
              displayedHeaders,
              "[TC_080] The first product should remain displayed and the second product should be displayed beside it"
            ).toEqual([
              `${firstProduct.name} - ${firstProduct.code}`,
              `${secondProduct.name} - ${secondProduct.code}`,
            ]);
          }
        );
      }
    );

    test(
      "TC_081 - Verify each compared product displays its corresponding details and specifications",
      async ({
        comparisonWorkflowHelper,
        productComparisonPage,
      }) => {
        const firstProduct =
          productComparisonData.products
            .portableDvdPlayer;

        const secondProduct =
          productComparisonData.products
            .widescreenDvdPlayer;

        await test.step(
          "Add both products to the Product Comparison view",
          async () => {
            await comparisonWorkflowHelper
              .addProductToComparison(
                firstProduct
              );

            await comparisonWorkflowHelper
              .addProductToComparison(
                secondProduct
              );

            await expect(
              productComparisonPage.comparisonCards,
              "[TC_081] Both selected products should be displayed in the Product Comparison view"
            ).toHaveCount(2);
          }
        );

        await test.step(
          `Review the details displayed for ${firstProduct.name}`,
          async () => {
            await expect(
              productComparisonPage
                .comparisonCardHeader(
                  firstProduct.name,
                  firstProduct.code
                ),
              `[TC_081] The first comparison card should display ${firstProduct.name} and ${firstProduct.code}`
            ).toHaveText(
              `${firstProduct.name} - ${firstProduct.code}`
            );

            await expect(
              productComparisonPage
                .comparisonProductImage(
                  firstProduct.name,
                  firstProduct.code
                ),
              `[TC_081] The first comparison card should display the image for ${firstProduct.name}`
            ).toBeVisible();

            await expect(
              productComparisonPage
                .comparisonProductImage(
                  firstProduct.name,
                  firstProduct.code
                ),
              `[TC_081] The first comparison card should display the corresponding ${firstProduct.imageFileName} image`
            ).toHaveAttribute(
              "src",
              new RegExp(
                `${firstProduct.imageFileName}$`
              )
            );

            await expect(
              productComparisonPage.productPrice(
                firstProduct.name,
                firstProduct.code
              ),
              `[TC_081] The first comparison card should display the price as ${firstProduct.price}`
            ).toHaveText(firstProduct.price);

            await expect(
              productComparisonPage
                .productCurrency(
                  firstProduct.name,
                  firstProduct.code
                ),
              `[TC_081] The first comparison card should display the currency as ${firstProduct.currency}`
            ).toHaveText(
              firstProduct.currency
            );

            await expect(
              productComparisonPage.productStatus(
                firstProduct.name,
                firstProduct.code
              ),
              `[TC_081] The first comparison card should display the availability as ${firstProduct.status}`
            ).toHaveText(firstProduct.status);

            await expect(
              productComparisonPage
                .specificationValue(
                  firstProduct.name,
                  firstProduct.code,
                  firstProduct.supplier
                ),
              `[TC_081] The first comparison card should display the supplier as ${firstProduct.supplier}`
            ).toBeVisible();

            await expect(
              productComparisonPage
                .specificationValue(
                  firstProduct.name,
                  firstProduct.code,
                  firstProduct.description
                ),
              "[TC_081] The first comparison card should display the corresponding product description"
            ).toBeVisible();

            await expect(
              productComparisonPage
                .specificationValue(
                  firstProduct.name,
                  firstProduct.code,
                  firstProduct.weight
                ),
              `[TC_081] The first comparison card should display the weight as ${firstProduct.weight}`
            ).toBeVisible();

            await expect(
              productComparisonPage
                .specificationValue(
                  firstProduct.name,
                  firstProduct.code,
                  firstProduct.measures
                ),
              `[TC_081] The first comparison card should display the measures as ${firstProduct.measures}`
            ).toBeVisible();
          }
        );

        await test.step(
          `Review the details displayed for ${secondProduct.name}`,
          async () => {
            await expect(
              productComparisonPage
                .comparisonCardHeader(
                  secondProduct.name,
                  secondProduct.code
                ),
              `[TC_081] The second comparison card should display ${secondProduct.name} and ${secondProduct.code}`
            ).toHaveText(
              `${secondProduct.name} - ${secondProduct.code}`
            );

            await expect(
              productComparisonPage
                .comparisonProductImage(
                  secondProduct.name,
                  secondProduct.code
                ),
              `[TC_081] The second comparison card should display the image for ${secondProduct.name}`
            ).toBeVisible();

            await expect(
              productComparisonPage
                .comparisonProductImage(
                  secondProduct.name,
                  secondProduct.code
                ),
              `[TC_081] The second comparison card should display the corresponding ${secondProduct.imageFileName} image`
            ).toHaveAttribute(
              "src",
              new RegExp(
                `${secondProduct.imageFileName}$`
              )
            );

            await expect(
              productComparisonPage.productPrice(
                secondProduct.name,
                secondProduct.code
              ),
              `[TC_081] The second comparison card should display the price as ${secondProduct.price}`
            ).toHaveText(secondProduct.price);

            await expect(
              productComparisonPage
                .productCurrency(
                  secondProduct.name,
                  secondProduct.code
                ),
              `[TC_081] The second comparison card should display the currency as ${secondProduct.currency}`
            ).toHaveText(
              secondProduct.currency
            );

            await expect(
              productComparisonPage.productStatus(
                secondProduct.name,
                secondProduct.code
              ),
              `[TC_081] The second comparison card should display the availability as ${secondProduct.status}`
            ).toHaveText(secondProduct.status);

            await expect(
              productComparisonPage
                .specificationValue(
                  secondProduct.name,
                  secondProduct.code,
                  secondProduct.supplier
                ),
              `[TC_081] The second comparison card should display the supplier as ${secondProduct.supplier}`
            ).toBeVisible();

            await expect(
              productComparisonPage
                .specificationValue(
                  secondProduct.name,
                  secondProduct.code,
                  secondProduct.description
                ),
              "[TC_081] The second comparison card should display the corresponding product description"
            ).toBeVisible();

            await expect(
              productComparisonPage
                .specificationValue(
                  secondProduct.name,
                  secondProduct.code,
                  secondProduct.weight
                ),
              `[TC_081] The second comparison card should display the weight as ${secondProduct.weight}`
            ).toBeVisible();

            await expect(
              productComparisonPage
                .specificationValue(
                  secondProduct.name,
                  secondProduct.code,
                  secondProduct.measures
                ),
              `[TC_081] The second comparison card should display the measures as ${secondProduct.measures}`
            ).toBeVisible();
          }
        );
      }
    );

    test(
      "TC_082 - Verify removing one compared product does not affect the remaining product",
      async ({
        comparisonWorkflowHelper,
        productComparisonPage,
      }) => {
        const remainingProduct =
          productComparisonData.products
            .portableDvdPlayer;

        const removedProduct =
          productComparisonData.products
            .widescreenDvdPlayer;

        const replacementProduct =
          productComparisonData.products
            .cableKit;

        await test.step(
          "Add two products to the Product Comparison view",
          async () => {
            await comparisonWorkflowHelper
              .addProductToComparison(
                remainingProduct
              );

            await comparisonWorkflowHelper
              .addProductToComparison(
                removedProduct
              );
          }
        );

        await test.step(
          `Remove ${removedProduct.name} from the comparison`,
          async () => {
            await productComparisonPage
              .removeProduct(
                removedProduct.name,
                removedProduct.code
              );

            await expect(
              productComparisonPage
                .comparisonCard(
                  removedProduct.name,
                  removedProduct.code
                ),
              `[TC_082] ${removedProduct.name} should be removed from the Product Comparison view`
            ).toHaveCount(0);
          }
        );

        await test.step(
          `Review the remaining comparison card for ${remainingProduct.name}`,
          async () => {
            await expect(
              productComparisonPage
                .comparisonCard(
                  remainingProduct.name,
                  remainingProduct.code
                ),
              `[TC_082] The comparison card for ${remainingProduct.name} should remain displayed`
            ).toBeVisible();

            await expect(
              productComparisonPage.comparisonCards,
              "[TC_082] One comparison card should remain after removing the other product"
            ).toHaveCount(1);
          }
        );

        await test.step(
          `Select Compare for ${replacementProduct.name}`,
          async () => {
            await comparisonWorkflowHelper
              .addProductToComparison(
                replacementProduct
              );

            await expect(
              productComparisonPage
                .comparisonCard(
                  replacementProduct.name,
                  replacementProduct.code
                ),
              `[TC_082] ${replacementProduct.name} should be added to the vacant comparison position`
            ).toBeVisible();
          }
        );

        await test.step(
          "Review the comparison cards after adding the replacement product",
          async () => {
            const displayedHeaders =
              await productComparisonPage
                .getDisplayedComparisonHeaders();

            expect(
              displayedHeaders,
              "[TC_082] The remaining product should remain unaffected and the newly selected product should be displayed beside it"
            ).toEqual([
              `${remainingProduct.name} - ${remainingProduct.code}`,
              `${replacementProduct.name} - ${replacementProduct.code}`,
            ]);

            await expect(
              productComparisonPage.comparisonCards,
              "[TC_082] Two comparison cards should be displayed after filling the vacant position"
            ).toHaveCount(2);
          }
        );
      }
    );

    test(
      "TC_083 - Verify removing all compared products displays the empty comparison state",
      async ({
        comparisonWorkflowHelper,
        productComparisonPage,
      }) => {
        const firstProduct =
          productComparisonData.products
            .portableDvdPlayer;

        const secondProduct =
          productComparisonData.products
            .widescreenDvdPlayer;

        await test.step(
          "Add two products to the Product Comparison view",
          async () => {
            await comparisonWorkflowHelper
              .addProductToComparison(
                firstProduct
              );

            await comparisonWorkflowHelper
              .addProductToComparison(
                secondProduct
              );
          }
        );

        await test.step(
          `Remove ${secondProduct.name} from the comparison`,
          async () => {
            await productComparisonPage
              .removeProduct(
                secondProduct.name,
                secondProduct.code
              );

            await expect(
              productComparisonPage
                .comparisonCard(
                  firstProduct.name,
                  firstProduct.code
                ),
              `[TC_083] The comparison card for ${firstProduct.name} should remain after removing ${secondProduct.name}`
            ).toBeVisible();

            await expect(
              productComparisonPage.comparisonCards,
              "[TC_083] One comparison card should remain after removing the first selected product"
            ).toHaveCount(1);
          }
        );

        await test.step(
          `Remove ${firstProduct.name} from the comparison`,
          async () => {
            await productComparisonPage
              .removeProduct(
                firstProduct.name,
                firstProduct.code
              );

            await expect(
              productComparisonPage
                .comparisonCard(
                  firstProduct.name,
                  firstProduct.code
                ),
              `[TC_083] The remaining comparison card for ${firstProduct.name} should be removed`
            ).toHaveCount(0);
          }
        );

        await test.step(
          "Review the empty Product Comparison state",
          async () => {
            await expect(
              productComparisonPage.comparisonCards,
              "[TC_083] The empty comparison state should not display any comparison cards"
            ).toHaveCount(0);

            await expect(
              productComparisonPage.guidancePanel,
              "[TC_083] The empty comparison state should display the product-comparison guidance"
            ).toBeVisible();

            await expect(
              productComparisonPage.guidanceHeading,
              "[TC_083] The empty comparison state should display the How to Compare Products heading"
            ).toBeVisible();
          }
        );
      }
    );

    test(
      "TC_084 - Verify the same product is not added multiple times to the Product Comparison view",
      async ({
        comparisonWorkflowHelper,
        productComparisonPage,
      }) => {
        const product =
          productComparisonData.products
            .portableDvdPlayer;

        await test.step(
          `Select Compare for ${product.name}`,
          async () => {
            await comparisonWorkflowHelper
              .addProductToComparison(
                product
              );

            await expect(
              productComparisonPage.comparisonCards,
              `[TC_084] One comparison card should be displayed for ${product.name}`
            ).toHaveCount(1);
          }
        );

        await test.step(
          `Select Compare again for ${product.name}`,
          async () => {
            await comparisonWorkflowHelper
              .addProductToComparison(
                product
              );
          }
        );

        await test.step(
          "Review the Product Comparison view after the duplicate selection attempt",
          async () => {
            await expect(
              productComparisonPage
                .comparisonCard(
                  product.name,
                  product.code
                ),
              `[TC_084] Only one comparison card should be displayed for ${product.name}`
            ).toHaveCount(1);

            await expect(
              productComparisonPage.comparisonCards,
              "[TC_084] The same product should not be added as a duplicate comparison entry"
            ).toHaveCount(1);

            const displayedHeaders =
              await productComparisonPage
                .getDisplayedComparisonHeaders();

            expect(
              displayedHeaders,
              `[TC_084] The Product Comparison view should continue to display only ${product.name}`
            ).toEqual([
              `${product.name} - ${product.code}`,
            ]);
          }
        );
      }
    );

    test(
      "TC_085 - Verify selecting a third product replaces the second compared product",
      async ({
        comparisonWorkflowHelper,
        productComparisonPage,
      }) => {
        const firstProduct =
          productComparisonData.products
            .portableDvdPlayer;

        const replacedProduct =
          productComparisonData.products
            .widescreenDvdPlayer;

        const thirdProduct =
          productComparisonData.products
            .cableKit;

        await test.step(
          "Add the first two products to the Product Comparison view",
          async () => {
            await comparisonWorkflowHelper
              .addProductToComparison(
                firstProduct
              );

            await comparisonWorkflowHelper
              .addProductToComparison(
                replacedProduct
              );

            await expect(
              productComparisonPage.comparisonCards,
              "[TC_085] The first two selected products should be displayed before selecting a third product"
            ).toHaveCount(2);
          }
        );

        await test.step(
          `Select Compare for ${thirdProduct.name}`,
          async () => {
            await comparisonWorkflowHelper
              .addProductToComparison(
                thirdProduct
              );
          }
        );

        await test.step(
          "Review the comparison cards displayed after selecting the third product",
          async () => {
            await expect(
              productComparisonPage
                .comparisonCard(
                  firstProduct.name,
                  firstProduct.code
                ),
              `[TC_085] The first compared product ${firstProduct.name} should remain displayed`
            ).toBeVisible();

            await expect(
              productComparisonPage
                .comparisonCard(
                  replacedProduct.name,
                  replacedProduct.code
                ),
              `[TC_085] The second compared product ${replacedProduct.name} should be replaced`
            ).toHaveCount(0);

            await expect(
              productComparisonPage
                .comparisonCard(
                  thirdProduct.name,
                  thirdProduct.code
                ),
              `[TC_085] The newly selected product ${thirdProduct.name} should be displayed`
            ).toBeVisible();

            await expect(
              productComparisonPage.comparisonCards,
              "[TC_085] Only two comparison cards should be displayed after selecting a third product"
            ).toHaveCount(2);

            const displayedHeaders =
              await productComparisonPage
                .getDisplayedComparisonHeaders();

            expect(
              displayedHeaders,
              "[TC_085] The first product should remain and the second product should be replaced by the third product"
            ).toEqual([
              `${firstProduct.name} - ${firstProduct.code}`,
              `${thirdProduct.name} - ${thirdProduct.code}`,
            ]);
          }
        );
      }
    );

    test(
      "TC_086 - Verify an Available compared product can be added to the shopping cart",
      async ({
        comparisonWorkflowHelper,
        productComparisonPage,
        shoppingCartPage,
      }) => {
        const product =
          productComparisonData.products
            .portableDvdPlayer;

        await test.step(
          `Add ${product.name} to the Product Comparison view`,
          async () => {
            await comparisonWorkflowHelper
              .addProductToComparison(
                product
              );

            await expect(
              productComparisonPage.productStatus(
                product.name,
                product.code
              ),
              `[TC_086] ${product.name} should be displayed as Available in the Product Comparison view`
            ).toHaveText(product.status);
          }
        );

        await test.step(
          `Select Add to Cart for ${product.name}`,
          async () => {
            await productComparisonPage
              .addComparedProductToCart(
                product.name,
                product.code
              );
          }
        );

        await test.step(
          "Review the product-added confirmation message",
          async () => {
            await expect(
              shoppingCartPage
                .addedToCartMessage(
                  product.addedToCartMessage
                ),
              `[TC_086] The system should display a confirmation message indicating that ${product.name} was added to the shopping cart`
            ).toBeVisible();
          }
        );

        await test.step(
          "Select the shopping cart icon",
          async () => {
            await shoppingCartPage
              .openShoppingCart();

            await expect(
              shoppingCartPage.cartPageHeading,
              "[TC_086] The Shopping Cart view should be displayed"
            ).toBeVisible();
          }
        );

        await test.step(
          "Review the Items in Shopping Cart section",
          async () => {
            await expect(
              shoppingCartPage
                .cartSectionHeading,
              "[TC_086] The Items in Shopping Cart section should be displayed"
            ).toBeVisible();

            await expect(
              shoppingCartPage
                .cartProductName(product.name),
              `[TC_086] The shopping cart should display ${product.name}`
            ).toBeVisible();

            await expect(
              shoppingCartPage
                .cartProductStatus(
                  product.name,
                  product.status
                ),
              `[TC_086] The shopping cart should display ${product.name} with the status ${product.status}`
            ).toBeVisible();
          }
        );
      }
    );

    test(
      "TC_087 - Verify an Out of Stock compared product can be added after confirming delayed shipment",
      async ({
        comparisonWorkflowHelper,
        productComparisonPage,
        shoppingCartPage,
      }) => {
        const product =
          productComparisonData.products
            .widescreenDvdPlayer;

        await test.step(
          `Add ${product.name} to the Product Comparison view`,
          async () => {
            await comparisonWorkflowHelper
              .addProductToComparison(
                product
              );

            await expect(
              productComparisonPage.productStatus(
                product.name,
                product.code
              ),
              `[TC_087] ${product.name} should be displayed as Out of Stock in the Product Comparison view`
            ).toHaveText(product.status);
          }
        );

        await test.step(
          `Select Add to Cart for ${product.name}`,
          async () => {
            await productComparisonPage
              .addComparedProductToCart(
                product.name,
                product.code
              );

            await expect(
              shoppingCartPage
                .visibleAlertDialog,
              "[TC_087] A delayed-shipment confirmation dialog should be displayed"
            ).toBeVisible();
          }
        );

        await test.step(
          "Review the delayed-shipment confirmation message",
          async () => {
            await expect(
              shoppingCartPage.dialogMessage(
                productComparisonData
                  .dialogs
                  .outOfStockMessage
              ),
              "[TC_087] The confirmation message should explain that the product is Out of Stock and will be shipped when available"
            ).toBeVisible();
          }
        );

        await test.step(
          "Select OK on the delayed-shipment confirmation message",
          async () => {
            await shoppingCartPage
              .selectDialogAction(
                productComparisonData
                  .dialogs.buttons.ok
              );
          }
        );

        await test.step(
          "Review the product-added confirmation message",
          async () => {
            await expect(
              shoppingCartPage
                .addedToCartMessage(
                  product.addedToCartMessage
                ),
              `[TC_087] The system should display a confirmation message indicating that ${product.name} was added to the shopping cart`
            ).toBeVisible();
          }
        );

        await test.step(
          "Select the shopping cart icon",
          async () => {
            await shoppingCartPage
              .openShoppingCart();

            await expect(
              shoppingCartPage.cartPageHeading,
              "[TC_087] The Shopping Cart view should be displayed"
            ).toBeVisible();
          }
        );

        await test.step(
          "Review the Items in Shopping Cart section",
          async () => {
            await expect(
              shoppingCartPage
                .cartProductName(product.name),
              `[TC_087] The shopping cart should display the Out of Stock product ${product.name}`
            ).toBeVisible();

            await expect(
              shoppingCartPage
                .cartProductStatus(
                  product.name,
                  product.status
                ),
              `[TC_087] The shopping cart should display ${product.name} with the status ${product.status}`
            ).toBeVisible();
          }
        );
      }
    );

    test(
      "TC_088 - Verify a Discontinued compared product cannot be added to the shopping cart",
      async ({
        comparisonWorkflowHelper,
        productComparisonPage,
        shoppingCartPage,
      }) => {
        const product =
          productComparisonData.products
            .cableKit;

        await test.step(
          `Add ${product.name} to the Product Comparison view`,
          async () => {
            await comparisonWorkflowHelper
              .addProductToComparison(
                product
              );

            await expect(
              productComparisonPage.productStatus(
                product.name,
                product.code
              ),
              `[TC_088] ${product.name} should be displayed as Discontinued in the Product Comparison view`
            ).toHaveText(product.status);
          }
        );

        await test.step(
          `Select Add to Cart for ${product.name}`,
          async () => {
            await productComparisonPage
              .addComparedProductToCart(
                product.name,
                product.code
              );

            await expect(
              shoppingCartPage
                .visibleAlertDialog,
              "[TC_088] A discontinued-product message should be displayed"
            ).toBeVisible();
          }
        );

        await test.step(
          "Review the discontinued-product message",
          async () => {
            await expect(
              shoppingCartPage.dialogMessage(
                productComparisonData
                  .dialogs
                  .discontinuedMessage
              ),
              "[TC_088] The message should explain that the Discontinued product cannot be ordered"
            ).toBeVisible();
          }
        );

        await test.step(
          "Select Close on the discontinued-product message",
          async () => {
            await shoppingCartPage
              .selectDialogAction(
                productComparisonData
                  .dialogs.buttons.close
              );

            await expect(
              shoppingCartPage
                .visibleAlertDialog,
              "[TC_088] The discontinued-product message should close"
            ).toBeHidden();

            await expect(
              productComparisonPage
                .comparisonCard(
                  product.name,
                  product.code
                ),
              "[TC_088] The Product Comparison view should remain displayed after closing the message"
            ).toBeVisible();
          }
        );

        await test.step(
          "Select the shopping cart icon",
          async () => {
            await shoppingCartPage
              .openShoppingCart();

            await expect(
              shoppingCartPage.cartPageHeading,
              "[TC_088] The Shopping Cart view should be displayed"
            ).toBeVisible();
          }
        );

        await test.step(
          "Review the Items in Shopping Cart section",
          async () => {
            await expect(
              shoppingCartPage
                .emptyCartMessage,
              "[TC_088] The shopping cart should remain empty"
            ).toBeVisible();

            await expect(
              shoppingCartPage
                .cartProductRow(product.name),
              `[TC_088] The shopping cart should not display the Discontinued product ${product.name}`
            ).toHaveCount(0);
          }
        );
      }
    );

    test(
      "TC_089 - Verify the compared product image can be enlarged and closed without affecting the comparison",
      async ({
        comparisonWorkflowHelper,
        productComparisonPage,
      }) => {
        const firstProduct =
          productComparisonData.products
            .portableDvdPlayer;

        const secondProduct =
          productComparisonData.products
            .widescreenDvdPlayer;

        await test.step(
          "Add two products to the Product Comparison view",
          async () => {
            await comparisonWorkflowHelper
              .addProductToComparison(
                firstProduct
              );

            await comparisonWorkflowHelper
              .addProductToComparison(
                secondProduct
              );
          }
        );

        await test.step(
          `Select the image-enlargement control for ${firstProduct.name}`,
          async () => {
            await productComparisonPage
              .openEnlargedProductImage(
                firstProduct.name,
                firstProduct.code
              );

            await expect(
              productComparisonPage
                .enlargedProductImage(
                  firstProduct.imageFileName
                ),
              `[TC_089] An enlarged-image dialog should open for ${firstProduct.name}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Review the product image displayed in the enlarged-image dialog",
          async () => {
            await expect(
              productComparisonPage
                .enlargedProductImage(
                  firstProduct.imageFileName
                ),
              `[TC_089] The enlarged-image dialog should display the image corresponding to ${firstProduct.name}`
            ).toHaveAttribute(
              "src",
              new RegExp(
                `${firstProduct.imageFileName}$`
              )
            );
          }
        );

        await test.step(
          "Review the product name displayed in the enlarged-image dialog",
          async () => {
            await expect(
              productComparisonPage
                .enlargedProductName(
                  firstProduct.name
                ),
              `[TC_089] The enlarged-image dialog should display the product name as ${firstProduct.name}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Select the Close button",
          async () => {
            await productComparisonPage
              .closeEnlargedProductImage();

            await expect(
              productComparisonPage
                .enlargedProductImage(
                  firstProduct.imageFileName
                ),
              "[TC_089] The enlarged-image dialog should close"
            ).toBeHidden();
          }
        );

        await test.step(
          "Review the Product Comparison view after closing the image",
          async () => {
            await expect(
              productComparisonPage.comparisonCards,
              "[TC_089] Both compared products should remain displayed after closing the enlarged image"
            ).toHaveCount(2);

            const displayedHeaders =
              await productComparisonPage
                .getDisplayedComparisonHeaders();

            expect(
              displayedHeaders,
              "[TC_089] Closing the enlarged image should not affect the compared products"
            ).toEqual([
              `${firstProduct.name} - ${firstProduct.code}`,
              `${secondProduct.name} - ${secondProduct.code}`,
            ]);
          }
        );
      }
    );

    test(
      "TC_090 - Verify changing the product category clears the existing comparison selection",
      async ({
        productCatalogPage,
        productListPage,
        comparisonWorkflowHelper,
        productComparisonPage,
      }) => {
        const previousProduct =
          productComparisonData.products
            .portableDvdPlayer;

        const newProduct =
          productComparisonData.products
            .flatWatch;

        await test.step(
          `Select Compare for ${previousProduct.name}`,
          async () => {
            await comparisonWorkflowHelper
              .addProductToComparison(
                previousProduct
              );
          }
        );

        await test.step(
          "Review the displayed comparison card",
          async () => {
            await expect(
              productComparisonPage
                .comparisonCard(
                  previousProduct.name,
                  previousProduct.code
                ),
              `[TC_090] The Product Comparison view should display one comparison card for ${previousProduct.name}`
            ).toBeVisible();

            await expect(
              productComparisonPage.comparisonCards,
              "[TC_090] One comparison card should be displayed for the Accessories product"
            ).toHaveCount(1);
          }
        );

        await test.step(
          "Select the Back button to return to the category list",
          async () => {
            await productCatalogPage
              .returnToCategoryList();

            await productCatalogPage
              .categoryRow(
                productComparisonData
                  .categories.flatScreenTvs
              )
              .waitFor({
                state: "visible",
              });
          }
        );

        await test.step(
          "Select the Flat Screen TVs category",
          async () => {
            await productCatalogPage
              .selectCategory(
                productComparisonData
                  .categories.flatScreenTvs
              );

            await expect(
              productCatalogPage
                .categoryHeading(
                  productComparisonData
                    .categories.flatScreenTvs
                ),
              "[TC_090] The Flat Screen TVs product list should be displayed"
            ).toBeVisible();

            await productListPage
              .compareAction(newProduct.name)
              .waitFor({
                state: "visible",
              });
          }
        );

        await test.step(
          `Select Compare for ${newProduct.name}`,
          async () => {
            await comparisonWorkflowHelper
              .addProductToComparison(
                newProduct
              );
          }
        );

        await test.step(
          "Review the Product Comparison view after changing the category",
          async () => {
            await expect(
              productComparisonPage
                .comparisonCard(
                  newProduct.name,
                  newProduct.code
                ),
              `[TC_090] The Product Comparison view should display ${newProduct.name}`
            ).toBeVisible();

            await expect(
              productComparisonPage
                .comparisonCard(
                  previousProduct.name,
                  previousProduct.code
                ),
              `[TC_090] The Product Comparison view should not retain ${previousProduct.name} from the previous category`
            ).toHaveCount(0);

            await expect(
              productComparisonPage.comparisonCards,
              "[TC_090] Only one comparison card should be displayed after changing the category"
            ).toHaveCount(1);

            await expect(
              productComparisonPage.guidancePanel,
              "[TC_090] The vacant comparison position should display the product-comparison guidance"
            ).toBeVisible();

            const displayedHeaders =
              await productComparisonPage
                .getDisplayedComparisonHeaders();

            expect(
              displayedHeaders,
              `[TC_090] The Product Comparison view should display only ${newProduct.name}`
            ).toEqual([
              `${newProduct.name} - ${newProduct.code}`,
            ]);
          }
        );
      }
    );
  }
);