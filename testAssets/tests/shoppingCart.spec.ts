import {
    test,
    expect,
} from "../pages/shoppingCartFixture";

import addToCartData from "../testData/addToCartData";

import shoppingCartData from "../testData/shoppingCartData";
import {
    buildAddedToCartMessage,
} from "../../helper/messageUtility";


test.describe(
    "REQ-010 | Shopping Cart @functional @cart",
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
                            "[Shopping Cart] The Shopping Cart application should be displayed"
                        ).toBeVisible();
                    }
                );
            }
        );

        test(
            "TC_102 - Verify one active cart item displays the correct details, total, and Proceed state",
            async ({
                productWorkflowHelper,
                productDetailsPage,
                shoppingCartPage,
                checkoutPage,
            }) => {
                const product =
                    shoppingCartData.products
                        .portableDvdPlayer;

                await test.step(
                    `Prepare the precondition with 1 x ${product.name} in the shopping cart`,
                    async () => {
                        await productWorkflowHelper
                            .addProductFromCatalog(
                                shoppingCartData
                                    .categories.accessories,
                                product.name
                            );

                        await expect(
                            productDetailsPage.productName(
                                product.name
                            ),
                            `[TC_102] The Product Details view should be displayed for ${product.name} while preparing the precondition`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage
                                .addedToCartMessage(
                                    buildAddedToCartMessage(
                                        product.name
                                    )
                                ),
                            `[TC_102] ${product.name} should be added while preparing the cart precondition`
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
                            "[TC_102] The Shopping Cart view should be displayed"
                        ).toHaveText(
                            shoppingCartData
                                .headings.shoppingCart
                        );
                    }
                );

                await test.step(
                    "Review the product name displayed in the Items in Shopping Cart section",
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartProductName(
                                    product.name
                                ),
                            `[TC_102] ${product.name} should be displayed as an active cart item`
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
                                    shoppingCartData
                                        .quantities.one
                                        .displayedText
                                ),
                            `[TC_102] The quantity of ${product.name} should be displayed as 1 x`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Review the unit price displayed for the product",
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartProductPrice(
                                    product.name
                                ),
                            `[TC_102] The unit price of ${product.name} should be displayed as ${product.displayedPrice}`
                        ).toHaveText(
                            product.displayedPrice
                        );

                        await expect(
                            shoppingCartPage
                                .cartProductCurrency(
                                    product.name
                                ),
                            `[TC_102] The currency of ${product.name} should be displayed as ${product.currency}`
                        ).toHaveText(
                            product.currency
                        );
                    }
                );

                await test.step(
                    "Review the availability status displayed for the product",
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartProductStatus(
                                    product.name,
                                    product.status
                                ),
                            `[TC_102] ${product.name} should be displayed as ${product.status}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Review the cart total",
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartTotal,
                            "[TC_102] The cart total should be displayed as 449,99 EUR"
                        ).toHaveText(
                            shoppingCartData
                                .totals
                                .onePortableDvdPlayer
                                .displayedText
                        );
                    }
                );

                await test.step(
                    "Review the state of the Proceed button",
                    async () => {
                        await expect(
                            shoppingCartPage
                                .proceedButton,
                            "[TC_102] The Proceed button should be enabled because an active cart item is present"
                        ).toBeEnabled();
                    }
                );

                await test.step(
                    "Select the Proceed button",
                    async () => {
                        await shoppingCartPage
                            .selectProceed();

                        await checkoutPage
                            .waitForCheckoutView();

                        await expect(
                            checkoutPage
                                .checkoutHeading,
                            "[TC_102] The Checkout view should open after selecting Proceed"
                        ).toHaveText(
                            shoppingCartData
                                .headings.checkout
                        );
                    }
                );

                await test.step(
                    "Review the product displayed in the Checkout view",
                    async () => {
                        await expect(
                            checkoutPage
                                .checkoutProductName(
                                    product.name
                                ),
                            `[TC_102] The Checkout view should display ${product.name}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Review the total displayed in the Checkout view",
                    async () => {
                        await expect(
                            checkoutPage
                                .checkoutTotal,
                            "[TC_102] The Checkout view should display the total as 449,99 EUR"
                        ).toHaveText(
                            shoppingCartData
                                .totals
                                .onePortableDvdPlayer
                                .displayedText
                        );
                    }
                );
            }
        );

        test(
            "TC_103 - Verify multiple different Available products remain separate and produce the correct cart total",
            async ({
                cartWorkflowHelper,
                shoppingCartPage,
            }) => {
                const firstProduct =
                    shoppingCartData.products
                        .portableDvdPlayer;

                const secondProduct =
                    shoppingCartData.products
                        .beamBreakerB2;

                await test.step(
                    `Prepare the precondition with ${firstProduct.name} and ${secondProduct.name} in the shopping cart`,
                    async () => {
                        await cartWorkflowHelper
                            .addAvailableProductsFromSameCategory(
                                shoppingCartData
                                    .categories.accessories,
                                [
                                    {
                                        name: firstProduct.name,
                                        quantity:
                                            shoppingCartData
                                                .quantities.one.value,
                                        addedToCartMessage:
                                            buildAddedToCartMessage(
                                                firstProduct.name
                                            ),
                                    },
                                    {
                                        name: secondProduct.name,
                                        quantity:
                                            shoppingCartData
                                                .quantities.one.value,
                                        addedToCartMessage:
                                            buildAddedToCartMessage(
                                                secondProduct.name
                                            ),
                                    },
                                ]
                            );

                        await expect(
                            shoppingCartPage
                                .addedToCartMessage(
                                    buildAddedToCartMessage(
                                        secondProduct.name
                                    )
                                ),
                            `[TC_103] ${secondProduct.name} should be added while preparing the cart precondition`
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
                            "[TC_103] The Shopping Cart view should be displayed"
                        ).toHaveText(
                            shoppingCartData
                                .headings.shoppingCart
                        );
                    }
                );

                await test.step(
                    `Review the ${firstProduct.name} entry`,
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartProductRow(
                                    firstProduct.name
                                ),
                            `[TC_103] ${firstProduct.name} should be displayed as a separate cart entry`
                        ).toHaveCount(1);
                    }
                );

                await test.step(
                    `Review the quantity displayed for ${firstProduct.name}`,
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartProductQuantity(
                                    firstProduct.name,
                                    shoppingCartData
                                        .quantities.one
                                        .displayedText
                                ),
                            `[TC_103] The quantity of ${firstProduct.name} should be displayed as 1 x`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    `Review the unit price displayed for ${firstProduct.name}`,
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartProductPrice(
                                    firstProduct.name
                                ),
                            `[TC_103] The unit price of ${firstProduct.name} should be displayed as ${firstProduct.displayedPrice}`
                        ).toHaveText(
                            firstProduct.displayedPrice
                        );

                        await expect(
                            shoppingCartPage
                                .cartProductCurrency(
                                    firstProduct.name
                                ),
                            `[TC_103] The currency of ${firstProduct.name} should be displayed as ${firstProduct.currency}`
                        ).toHaveText(
                            firstProduct.currency
                        );
                    }
                );

                await test.step(
                    `Review the ${secondProduct.name} entry`,
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartProductRow(
                                    secondProduct.name
                                ),
                            `[TC_103] ${secondProduct.name} should be displayed as a separate cart entry`
                        ).toHaveCount(1);
                    }
                );

                await test.step(
                    `Review the quantity displayed for ${secondProduct.name}`,
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartProductQuantity(
                                    secondProduct.name,
                                    shoppingCartData
                                        .quantities.one
                                        .displayedText
                                ),
                            `[TC_103] The quantity of ${secondProduct.name} should be displayed as 1 x`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    `Review the unit price displayed for ${secondProduct.name}`,
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartProductPrice(
                                    secondProduct.name
                                ),
                            `[TC_103] The unit price of ${secondProduct.name} should be displayed as ${secondProduct.displayedPrice}`
                        ).toHaveText(
                            secondProduct.displayedPrice
                        );

                        await expect(
                            shoppingCartPage
                                .cartProductCurrency(
                                    secondProduct.name
                                ),
                            `[TC_103] The currency of ${secondProduct.name} should be displayed as ${secondProduct.currency}`
                        ).toHaveText(
                            secondProduct.currency
                        );
                    }
                );

                await test.step(
                    "Calculate the expected cart total",
                    async () => {
                        const calculatedTotal =
                            firstProduct.unitPrice +
                            secondProduct.unitPrice;

                        expect(
                            calculatedTotal,
                            "[TC_103] The calculated total of both Available products should equal 1.128,99 EUR"
                        ).toBeCloseTo(
                            shoppingCartData
                                .totals
                                .portableDvdAndBeamBreaker
                                .amount,
                            2
                        );
                    }
                );

                await test.step(
                    "Review the cart total displayed by the system",
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartTotal,
                            "[TC_103] The displayed cart total should equal 1.128,99 EUR"
                        ).toHaveText(
                            shoppingCartData
                                .totals
                                .portableDvdAndBeamBreaker
                                .displayedText
                        );
                    }
                );
            }
        );

        test(
            "TC_104 - Verify repeatedly adding the same product increases its quantity in one cart entry",
            async ({
                productCatalogPage,
                productListPage,
                productDetailsPage,
                shoppingCartPage,
            }) => {
                const product =
                    shoppingCartData.products
                        .portableDvdPlayer;

                const expectedMessage =
                    buildAddedToCartMessage(
                        product.name
                    );

                await test.step(
                    "Prepare the precondition by opening the Accessories product list",
                    async () => {
                        await productCatalogPage
                            .selectCategory(
                                shoppingCartData
                                    .categories.accessories
                            );

                        await expect(
                            productCatalogPage
                                .categoryHeading(
                                    shoppingCartData
                                        .categories.accessories
                                ),
                            "[TC_104] The Accessories product list should be displayed"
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
                            `[TC_104] The Product Details view should be displayed for ${product.name}`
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
                                .addedToCartMessage(
                                    expectedMessage
                                ),
                            `[TC_104] The first quantity of ${product.name} should be added to the shopping cart`
                        ).toBeVisible();

                        await shoppingCartPage
                            .waitForAddedToCartMessageToClose(
                                expectedMessage
                            );
                    }
                );

                await test.step(
                    "Select the Add to Cart button again",
                    async () => {
                        await productDetailsPage
                            .addProductToCart();

                        await expect(
                            shoppingCartPage
                                .addedToCartMessage(
                                    expectedMessage
                                ),
                            `[TC_104] The second quantity of ${product.name} should be added to the shopping cart`
                        ).toBeVisible();

                        await shoppingCartPage
                            .waitForAddedToCartMessageToClose(
                                expectedMessage
                            );
                    }
                );

                await test.step(
                    "Select the Add to Cart button a third time",
                    async () => {
                        await productDetailsPage
                            .addProductToCart();

                        await expect(
                            shoppingCartPage
                                .addedToCartMessage(
                                    expectedMessage
                                ),
                            `[TC_104] The third quantity of ${product.name} should be added to the shopping cart`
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
                            "[TC_104] The Shopping Cart view should be displayed"
                        ).toHaveText(
                            shoppingCartData
                                .headings.shoppingCart
                        );
                    }
                );

                await test.step(
                    "Review the number of entries displayed for the product",
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartProductRow(
                                    product.name
                                ),
                            `[TC_104] ${product.name} should be displayed as one cart entry without duplicates`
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
                                    shoppingCartData
                                        .quantities.three
                                        .displayedText
                                ),
                            `[TC_104] The quantity of ${product.name} should be displayed as 3 x`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Review the unit price displayed for the product",
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartProductPrice(
                                    product.name
                                ),
                            `[TC_104] The unit price should remain ${product.displayedPrice}`
                        ).toHaveText(
                            product.displayedPrice
                        );

                        await expect(
                            shoppingCartPage
                                .cartProductCurrency(
                                    product.name
                                ),
                            `[TC_104] The currency should remain ${product.currency}`
                        ).toHaveText(
                            product.currency
                        );
                    }
                );

                await test.step(
                    "Calculate the expected cart total",
                    async () => {
                        const calculatedTotal =
                            product.unitPrice *
                            shoppingCartData
                                .quantities.three.value;

                        expect(
                            calculatedTotal,
                            "[TC_104] Three quantities of the product should produce a calculated total of 1.349,97 EUR"
                        ).toBeCloseTo(
                            shoppingCartData
                                .totals
                                .threePortableDvdPlayers
                                .amount,
                            2
                        );
                    }
                );

                await test.step(
                    "Review the cart total displayed by the system",
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartTotal,
                            "[TC_104] The displayed cart total should equal 1.349,97 EUR"
                        ).toHaveText(
                            shoppingCartData
                                .totals
                                .threePortableDvdPlayers
                                .displayedText
                        );
                    }
                );
            }
        );

        test(
            "TC_105 - Verify an Out of Stock product displays its status and is included in the cart total",
            async ({
                productCatalogPage,
                productListPage,
                productDetailsPage,
                shoppingCartPage,
            }) => {
                const product =
                    shoppingCartData.products
                        .widescreenDvdPlayer;

                await test.step(
                    `Prepare the precondition with 1 x ${product.name} after confirming delayed shipment`,
                    async () => {
                        await productCatalogPage
                            .selectCategory(
                                shoppingCartData
                                    .categories.accessories
                            );

                        await productListPage
                            .selectProduct(
                                product.name
                            );

                        await expect(
                            productDetailsPage
                                .productStatus(
                                    product.name,
                                    product.status
                                ),
                            `[TC_105] ${product.name} should be displayed as ${product.status} before it is added`
                        ).toBeVisible();

                        await productDetailsPage
                            .addProductToCart();

                        await expect(
                            shoppingCartPage
                                .dialogMessage(
                                    addToCartData
                                        .dialogs
                                        .outOfStockMessage
                                ),
                            "[TC_105] The delayed-shipment confirmation message should be displayed"
                        ).toBeVisible();

                        await shoppingCartPage
                            .selectDialogAction(
                                addToCartData
                                    .dialogs.buttons.ok
                            );

                        await expect(
                            shoppingCartPage
                                .addedToCartMessage(
                                    buildAddedToCartMessage(
                                        product.name
                                    )
                                ),
                            `[TC_105] ${product.name} should be added after confirming delayed shipment`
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
                            "[TC_105] The Shopping Cart view should be displayed"
                        ).toHaveText(
                            shoppingCartData
                                .headings.shoppingCart
                        );
                    }
                );

                await test.step(
                    "Review the product entry displayed in the Items in Shopping Cart section",
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartProductName(
                                    product.name
                                ),
                            `[TC_105] ${product.name} should be displayed as an active cart item`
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
                                    shoppingCartData
                                        .quantities.one
                                        .displayedText
                                ),
                            `[TC_105] The quantity of ${product.name} should be displayed as 1 x`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Review the availability status displayed for the product",
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartProductStatus(
                                    product.name,
                                    product.status
                                ),
                            `[TC_105] ${product.name} should be displayed as ${product.status}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Review the unit price displayed for the product",
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartProductPrice(
                                    product.name
                                ),
                            `[TC_105] The unit price of ${product.name} should be displayed as ${product.displayedPrice}`
                        ).toHaveText(
                            product.displayedPrice
                        );

                        await expect(
                            shoppingCartPage
                                .cartProductCurrency(
                                    product.name
                                ),
                            `[TC_105] The currency of ${product.name} should be displayed as ${product.currency}`
                        ).toHaveText(
                            product.currency
                        );
                    }
                );

                await test.step(
                    "Review the cart total",
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartTotal,
                            "[TC_105] The cart total should include the Out of Stock product and display 249,99 EUR"
                        ).toHaveText(
                            shoppingCartData
                                .totals
                                .oneOutOfStockDvdPlayer
                                .displayedText
                        );
                    }
                );

                await test.step(
                    "Review the state of the Proceed button",
                    async () => {
                        await expect(
                            shoppingCartPage
                                .proceedButton,
                            "[TC_105] The Proceed button should be enabled because delayed shipment was accepted"
                        ).toBeEnabled();
                    }
                );
            }
        );

        test(
            "TC_106 - Verify Available and Out of Stock products remain separate and produce the correct total",
            async ({
                cartWorkflowHelper,
                shoppingCartPage,
            }) => {
                const availableProduct =
                    shoppingCartData.products
                        .portableDvdPlayer;

                const outOfStockProduct =
                    shoppingCartData.products
                        .widescreenDvdPlayer;

                await test.step(
                    `Prepare the precondition with ${availableProduct.name} and ${outOfStockProduct.name} in the shopping cart`,
                    async () => {
                        await cartWorkflowHelper
                            .addAvailableAndOutOfStockProductsFromSameCategory(
                                shoppingCartData
                                    .categories.accessories,
                                {
                                    name: availableProduct.name,
                                    quantity:
                                        shoppingCartData
                                            .quantities.one.value,
                                    addedToCartMessage:
                                        buildAddedToCartMessage(
                                            availableProduct.name
                                        ),
                                },
                                outOfStockProduct.name,
                                addToCartData
                                    .dialogs.buttons.ok
                            );

                        await expect(
                            shoppingCartPage
                                .addedToCartMessage(
                                    buildAddedToCartMessage(
                                        outOfStockProduct.name
                                    )
                                ),
                            `[TC_106] ${outOfStockProduct.name} should be added after confirming delayed shipment`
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
                            "[TC_106] The Shopping Cart view should be displayed"
                        ).toHaveText(
                            shoppingCartData
                                .headings.shoppingCart
                        );
                    }
                );

                await test.step(
                    `Review the Available product entry for ${availableProduct.name}`,
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartProductRow(
                                    availableProduct.name
                                ),
                            `[TC_106] ${availableProduct.name} should be displayed as a separate cart entry`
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
                            `[TC_106] ${availableProduct.name} should be displayed as ${availableProduct.status}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    `Review the unit price of ${availableProduct.name}`,
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartProductPrice(
                                    availableProduct.name
                                ),
                            `[TC_106] The unit price of ${availableProduct.name} should be displayed as ${availableProduct.displayedPrice}`
                        ).toHaveText(
                            availableProduct
                                .displayedPrice
                        );

                        await expect(
                            shoppingCartPage
                                .cartProductCurrency(
                                    availableProduct.name
                                ),
                            `[TC_106] The currency of ${availableProduct.name} should be displayed as ${availableProduct.currency}`
                        ).toHaveText(
                            availableProduct.currency
                        );
                    }
                );

                await test.step(
                    `Review the Out of Stock product entry for ${outOfStockProduct.name}`,
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartProductRow(
                                    outOfStockProduct.name
                                ),
                            `[TC_106] ${outOfStockProduct.name} should be displayed as a separate cart entry`
                        ).toHaveCount(1);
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
                            `[TC_106] ${outOfStockProduct.name} should be displayed as ${outOfStockProduct.status}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    `Review the unit price of ${outOfStockProduct.name}`,
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartProductPrice(
                                    outOfStockProduct.name
                                ),
                            `[TC_106] The unit price of ${outOfStockProduct.name} should be displayed as ${outOfStockProduct.displayedPrice}`
                        ).toHaveText(
                            outOfStockProduct
                                .displayedPrice
                        );

                        await expect(
                            shoppingCartPage
                                .cartProductCurrency(
                                    outOfStockProduct.name
                                ),
                            `[TC_106] The currency of ${outOfStockProduct.name} should be displayed as ${outOfStockProduct.currency}`
                        ).toHaveText(
                            outOfStockProduct.currency
                        );
                    }
                );

                await test.step(
                    "Calculate the expected cart total",
                    async () => {
                        const calculatedTotal =
                            availableProduct.unitPrice +
                            outOfStockProduct.unitPrice;

                        expect(
                            calculatedTotal,
                            "[TC_106] The Available and Out of Stock products should produce a calculated total of 699,98 EUR"
                        ).toBeCloseTo(
                            shoppingCartData
                                .totals
                                .availableAndOutOfStock
                                .amount,
                            2
                        );
                    }
                );

                await test.step(
                    "Review the cart total displayed by the system",
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartTotal,
                            "[TC_106] The displayed cart total should equal 699,98 EUR"
                        ).toHaveText(
                            shoppingCartData
                                .totals
                                .availableAndOutOfStock
                                .displayedText
                        );
                    }
                );
            }
        );
        test(
            "TC_107 - Verify saving Edit Cart without deleting a product preserves the cart entry",
            async ({
                productWorkflowHelper,
                shoppingCartPage,
            }) => {
                const product =
                    shoppingCartData.products.portableDvdPlayer;

                await test.step(
                    `Prepare the precondition with 1 x ${product.name} in the shopping cart`,
                    async () => {
                        await productWorkflowHelper
                            .addProductFromCatalog(
                                shoppingCartData
                                    .categories.accessories,
                                product.name
                            );

                        await expect(
                            shoppingCartPage.addedToCartMessage(
                                buildAddedToCartMessage(
                                    product.name
                                )
                            ),
                            `[TC_107] ${product.name} should be added while preparing the cart precondition`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart view",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[TC_107] The Shopping Cart view should be displayed"
                        ).toHaveText(
                            shoppingCartData.headings.shoppingCart
                        );
                    }
                );

                await test.step(
                    "Select Edit your cart",
                    async () => {
                        await shoppingCartPage.openEditCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[TC_107] The cart heading should change to Edit Cart"
                        ).toHaveText(
                            shoppingCartData.headings.editCart
                        );
                    }
                );

                await test.step(
                    "Review the product and its Delete control",
                    async () => {
                        await expect(
                            shoppingCartPage.cartProductName(
                                product.name
                            ),
                            `[TC_107] ${product.name} should remain visible in Edit Cart mode`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.activeProductDeleteButton(
                                product.name
                            ),
                            `[TC_107] A Delete control should be displayed for ${product.name}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Select Save Changes without deleting the product",
                    async () => {
                        await shoppingCartPage.saveCartChanges();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[TC_107] The Shopping Cart view should be restored after saving changes"
                        ).toHaveText(
                            shoppingCartData.headings.shoppingCart
                        );
                    }
                );

                await test.step(
                    "Verify the product remains unchanged in the shopping cart",
                    async () => {
                        await expect(
                            shoppingCartPage.cartProductRow(
                                product.name
                            ),
                            `[TC_107] ${product.name} should remain as one cart entry`
                        ).toHaveCount(1);

                        await expect(
                            shoppingCartPage.cartProductQuantity(
                                product.name,
                                shoppingCartData.quantities.one
                                    .displayedText
                            ),
                            `[TC_107] The quantity of ${product.name} should remain 1 x`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductPrice(
                                product.name
                            ),
                            `[TC_107] The unit price of ${product.name} should remain ${product.displayedPrice}`
                        ).toHaveText(product.displayedPrice);

                        await expect(
                            shoppingCartPage.cartTotal,
                            "[TC_107] The cart total should remain 449,99 EUR"
                        ).toHaveText(
                            shoppingCartData.totals
                                .onePortableDvdPlayer.displayedText
                        );
                    }
                );
            }
        );

        test(
            "TC_108 - Verify cancelling product deletion preserves all cart items",
            async ({
                cartWorkflowHelper,
                shoppingCartPage,
            }) => {
                const firstProduct =
                    shoppingCartData.products.portableDvdPlayer;

                const secondProduct =
                    shoppingCartData.products.beamBreakerB2;

                await test.step(
                    `Prepare the precondition with ${firstProduct.name} and ${secondProduct.name} in the shopping cart`,
                    async () => {
                        await cartWorkflowHelper
                            .addAvailableProductsFromSameCategory(
                                shoppingCartData
                                    .categories.accessories,
                                [
                                    {
                                        name: firstProduct.name,
                                        quantity:
                                            shoppingCartData
                                                .quantities.one.value,
                                        addedToCartMessage:
                                            buildAddedToCartMessage(
                                                firstProduct.name
                                            ),
                                    },
                                    {
                                        name: secondProduct.name,
                                        quantity:
                                            shoppingCartData
                                                .quantities.one.value,
                                        addedToCartMessage:
                                            buildAddedToCartMessage(
                                                secondProduct.name
                                            ),
                                    },
                                ]
                            );

                        await expect(
                            shoppingCartPage.addedToCartMessage(
                                buildAddedToCartMessage(
                                    secondProduct.name
                                )
                            ),
                            `[TC_108] ${secondProduct.name} should be added while preparing the cart precondition`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart view and review the initial total",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.cartTotal,
                            "[TC_108] The initial cart total should be 1.128,99 EUR"
                        ).toHaveText(
                            shoppingCartData.totals
                                .portableDvdAndBeamBreaker
                                .displayedText
                        );
                    }
                );

                await test.step(
                    "Enter Edit Cart mode",
                    async () => {
                        await shoppingCartPage.openEditCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[TC_108] The cart heading should change to Edit Cart"
                        ).toHaveText(
                            shoppingCartData.headings.editCart
                        );
                    }
                );

                await test.step(
                    `Select Delete for ${secondProduct.name}`,
                    async () => {
                        await shoppingCartPage
                            .selectActiveProductDelete(
                                secondProduct.name
                            );

                        await expect(
                            shoppingCartPage.dialogHeading(
                                shoppingCartData.deletionDialog
                                    .heading
                            ),
                            "[TC_108] A Confirmation dialog should be displayed"
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.dialogMessage(
                                shoppingCartData.deletionDialog
                                    .message
                            ),
                            "[TC_108] The cart-entry deletion confirmation message should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Select Cancel in the confirmation dialog",
                    async () => {
                        await shoppingCartPage.selectDialogAction(
                            shoppingCartData.deletionDialog
                                .actions.cancel
                        );

                        await expect(
                            shoppingCartPage.visibleAlertDialog,
                            "[TC_108] The confirmation dialog should close after selecting Cancel"
                        ).toBeHidden();

                        await expect(
                            shoppingCartPage.cartProductRow(
                                secondProduct.name
                            ),
                            `[TC_108] ${secondProduct.name} should remain after deletion is cancelled`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Save the cart changes",
                    async () => {
                        await shoppingCartPage.saveCartChanges();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[TC_108] The Shopping Cart view should be displayed after saving changes"
                        ).toHaveText(
                            shoppingCartData.headings.shoppingCart
                        );
                    }
                );

                await test.step(
                    "Verify both products and the original total remain unchanged",
                    async () => {
                        await expect(
                            shoppingCartPage.cartProductRow(
                                firstProduct.name
                            ),
                            `[TC_108] ${firstProduct.name} should remain in the shopping cart`
                        ).toHaveCount(1);

                        await expect(
                            shoppingCartPage.cartProductRow(
                                secondProduct.name
                            ),
                            `[TC_108] ${secondProduct.name} should remain in the shopping cart`
                        ).toHaveCount(1);

                        await expect(
                            shoppingCartPage.cartTotal,
                            "[TC_108] The cart total should remain 1.128,99 EUR after cancellation"
                        ).toHaveText(
                            shoppingCartData.totals
                                .portableDvdAndBeamBreaker
                                .displayedText
                        );
                    }
                );
            }
        );

        test(
            "TC_109 - Verify confirming product deletion removes only the selected cart entry",
            async ({
                cartWorkflowHelper,
                shoppingCartPage,
            }) => {
                const retainedProduct =
                    shoppingCartData.products.portableDvdPlayer;

                const deletedProduct =
                    shoppingCartData.products.beamBreakerB2;

                await test.step(
                    `Prepare the precondition with ${retainedProduct.name} and ${deletedProduct.name} in the shopping cart`,
                    async () => {
                        await cartWorkflowHelper
                            .addAvailableProductsFromSameCategory(
                                shoppingCartData
                                    .categories.accessories,
                                [
                                    {
                                        name: retainedProduct.name,
                                        quantity:
                                            shoppingCartData
                                                .quantities.one.value,
                                        addedToCartMessage:
                                            buildAddedToCartMessage(
                                                retainedProduct.name
                                            ),
                                    },
                                    {
                                        name: deletedProduct.name,
                                        quantity:
                                            shoppingCartData
                                                .quantities.one.value,
                                        addedToCartMessage:
                                            buildAddedToCartMessage(
                                                deletedProduct.name
                                            ),
                                    },
                                ]
                            );

                        await expect(
                            shoppingCartPage.addedToCartMessage(
                                buildAddedToCartMessage(
                                    deletedProduct.name
                                )
                            ),
                            `[TC_109] ${deletedProduct.name} should be added while preparing the cart precondition`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart view and enter Edit Cart mode",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await shoppingCartPage.openEditCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[TC_109] The Edit Cart view should be displayed"
                        ).toHaveText(
                            shoppingCartData.headings.editCart
                        );
                    }
                );

                await test.step(
                    `Select Delete for ${deletedProduct.name}`,
                    async () => {
                        await shoppingCartPage
                            .selectActiveProductDelete(
                                deletedProduct.name
                            );

                        await expect(
                            shoppingCartPage.dialogMessage(
                                shoppingCartData.deletionDialog
                                    .message
                            ),
                            "[TC_109] The cart-entry deletion confirmation message should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Confirm the deletion",
                    async () => {
                        await shoppingCartPage.selectDialogAction(
                            shoppingCartData.deletionDialog
                                .actions.delete
                        );

                        await expect(
                            shoppingCartPage.visibleAlertDialog,
                            "[TC_109] The confirmation dialog should close after selecting Delete"
                        ).toBeHidden();
                    }
                );

                await test.step(
                    "Save the cart changes",
                    async () => {
                        await shoppingCartPage.saveCartChanges();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[TC_109] The Shopping Cart view should be displayed after saving changes"
                        ).toHaveText(
                            shoppingCartData.headings.shoppingCart
                        );
                    }
                );

                await test.step(
                    "Verify only the selected product was removed",
                    async () => {
                        await expect(
                            shoppingCartPage.cartProductRow(
                                deletedProduct.name
                            ),
                            `[TC_109] ${deletedProduct.name} should no longer be displayed`
                        ).toHaveCount(0);

                        await expect(
                            shoppingCartPage.cartProductRow(
                                retainedProduct.name
                            ),
                            `[TC_109] ${retainedProduct.name} should remain in the shopping cart`
                        ).toHaveCount(1);

                        await expect(
                            shoppingCartPage.cartTotal,
                            "[TC_109] The cart total should update to 449,99 EUR"
                        ).toHaveText(
                            shoppingCartData.totals
                                .onePortableDvdPlayer.displayedText
                        );
                    }
                );
            }
        );

        test(
            "TC_110 - Verify deleting a multi-quantity cart entry removes the complete product entry",
            async ({
                cartWorkflowHelper,
                shoppingCartPage,
            }) => {
                const deletedProduct =
                    shoppingCartData.products.portableDvdPlayer;

                const retainedProduct =
                    shoppingCartData.products.beamBreakerB2;

                await test.step(
                    `Prepare the precondition with 3 x ${deletedProduct.name} and 1 x ${retainedProduct.name}`,
                    async () => {
                        await cartWorkflowHelper
                            .addAvailableProductsFromSameCategory(
                                shoppingCartData
                                    .categories.accessories,
                                [
                                    {
                                        name: deletedProduct.name,
                                        quantity:
                                            shoppingCartData
                                                .quantities.three.value,
                                        addedToCartMessage:
                                            buildAddedToCartMessage(
                                                deletedProduct.name
                                            ),
                                    },
                                    {
                                        name: retainedProduct.name,
                                        quantity:
                                            shoppingCartData
                                                .quantities.one.value,
                                        addedToCartMessage:
                                            buildAddedToCartMessage(
                                                retainedProduct.name
                                            ),
                                    },
                                ]
                            );

                        await expect(
                            shoppingCartPage.addedToCartMessage(
                                buildAddedToCartMessage(
                                    retainedProduct.name
                                )
                            ),
                            `[TC_110] ${retainedProduct.name} should be added while preparing the cart precondition`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and verify the initial quantities and total",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.cartProductQuantity(
                                deletedProduct.name,
                                shoppingCartData.quantities.three
                                    .displayedText
                            ),
                            `[TC_110] ${deletedProduct.name} should display a quantity of 3 x`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(
                                retainedProduct.name,
                                shoppingCartData.quantities.one
                                    .displayedText
                            ),
                            `[TC_110] ${retainedProduct.name} should display a quantity of 1 x`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartTotal,
                            "[TC_110] The initial cart total should be 2.028,97 EUR"
                        ).toHaveText(
                            shoppingCartData.totals
                                .threeDvdPlayersAndBeamBreaker
                                .displayedText
                        );
                    }
                );

                await test.step(
                    `Delete the complete ${deletedProduct.name} entry`,
                    async () => {
                        await shoppingCartPage.openEditCart();

                        await shoppingCartPage
                            .selectActiveProductDelete(
                                deletedProduct.name
                            );

                        await expect(
                            shoppingCartPage.dialogMessage(
                                shoppingCartData.deletionDialog
                                    .message
                            ),
                            "[TC_110] The cart-entry deletion confirmation message should be displayed"
                        ).toBeVisible();

                        await shoppingCartPage.selectDialogAction(
                            shoppingCartData.deletionDialog
                                .actions.delete
                        );

                        await expect(
                            shoppingCartPage.visibleAlertDialog,
                            "[TC_110] The confirmation dialog should close after confirming deletion"
                        ).toBeHidden();
                    }
                );

                await test.step(
                    "Save the cart changes",
                    async () => {
                        await shoppingCartPage.saveCartChanges();
                    }
                );

                await test.step(
                    "Verify the complete multi-quantity entry was removed",
                    async () => {
                        await expect(
                            shoppingCartPage.cartProductRow(
                                deletedProduct.name
                            ),
                            `[TC_110] The complete ${deletedProduct.name} entry should be removed`
                        ).toHaveCount(0);

                        await expect(
                            shoppingCartPage.cartProductRow(
                                retainedProduct.name
                            ),
                            `[TC_110] ${retainedProduct.name} should remain in the cart`
                        ).toHaveCount(1);

                        await expect(
                            shoppingCartPage.cartProductQuantity(
                                retainedProduct.name,
                                shoppingCartData.quantities.one
                                    .displayedText
                            ),
                            `[TC_110] The remaining quantity of ${retainedProduct.name} should be 1 x`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartTotal,
                            "[TC_110] The cart total should update to 679,00 EUR"
                        ).toHaveText(
                            `Total: ${retainedProduct.displayedPrice} ${retainedProduct.currency}`
                        );
                    }
                );
            }
        );

        test(
            "TC_111 - Verify deleting the final active product creates an empty cart and disables Proceed",
            async ({
                productWorkflowHelper,
                shoppingCartPage,
            }) => {
                const product =
                    shoppingCartData.products.portableDvdPlayer;

                await test.step(
                    `Prepare the precondition with 1 x ${product.name} and no saved products`,
                    async () => {
                        await productWorkflowHelper
                            .addProductFromCatalog(
                                shoppingCartData
                                    .categories.accessories,
                                product.name
                            );

                        await expect(
                            shoppingCartPage.addedToCartMessage(
                                buildAddedToCartMessage(
                                    product.name
                                )
                            ),
                            `[TC_111] ${product.name} should be added while preparing the cart precondition`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and enter Edit Cart mode",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await shoppingCartPage.openEditCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[TC_111] The Edit Cart view should be displayed"
                        ).toHaveText(
                            shoppingCartData.headings.editCart
                        );
                    }
                );

                await test.step(
                    `Delete ${product.name}`,
                    async () => {
                        await shoppingCartPage
                            .selectActiveProductDelete(
                                product.name
                            );

                        await expect(
                            shoppingCartPage.dialogMessage(
                                shoppingCartData.deletionDialog
                                    .message
                            ),
                            "[TC_111] The cart-entry deletion confirmation message should be displayed"
                        ).toBeVisible();

                        await shoppingCartPage.selectDialogAction(
                            shoppingCartData.deletionDialog
                                .actions.delete
                        );

                        await expect(
                            shoppingCartPage.visibleAlertDialog,
                            "[TC_111] The deletion confirmation dialog should close"
                        ).toBeHidden();
                    }
                );

                await test.step(
                    "Save the cart changes",
                    async () => {
                        await shoppingCartPage.saveCartChanges();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[TC_111] The Shopping Cart view should be displayed after saving changes"
                        ).toHaveText(
                            shoppingCartData.headings.shoppingCart
                        );
                    }
                );

                await test.step(
                    "Verify the active cart is empty",
                    async () => {
                        await expect(
                            shoppingCartPage.emptyCartMessage,
                            "[TC_111] The active cart should display Your cart is empty"
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductRow(
                                product.name
                            ),
                            `[TC_111] ${product.name} should no longer be displayed in the active cart`
                        ).toHaveCount(0);

                        await expect(
                            shoppingCartPage.noSavedItemsMessage,
                            "[TC_111] The saved-items section should remain empty"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the total is zero and Proceed is disabled",
                    async () => {
                        await expect(
                            shoppingCartPage.cartTotal,
                            "[TC_111] The cart total should display 0,00 EUR"
                        ).toHaveText(
                            shoppingCartData.totals.zero
                                .displayedText
                        );

                        await expect(
                            shoppingCartPage.proceedButton,
                            "[TC_111] The Proceed button should be disabled because there are no active cart items"
                        ).toBeDisabled();
                    }
                );
            }
        );
        test(
            "TC_112 - Verify moving an active product to Saved for Later removes it from the active cart",
            async ({
                cartWorkflowHelper,
                shoppingCartPage,
            }) => {
                const product =
                    shoppingCartData.products.portableDvdPlayer;

                await test.step(
                    `Prepare the precondition with 2 x ${product.name} in the shopping cart`,
                    async () => {
                        await cartWorkflowHelper
                            .addAvailableProductsFromSameCategory(
                                shoppingCartData
                                    .categories.accessories,
                                [
                                    {
                                        name: product.name,
                                        quantity:
                                            shoppingCartData
                                                .quantities.two.value,
                                        addedToCartMessage:
                                            buildAddedToCartMessage(
                                                product.name
                                            ),
                                    },
                                ]
                            );

                        await expect(
                            shoppingCartPage.addedToCartMessage(
                                buildAddedToCartMessage(
                                    product.name
                                )
                            ),
                            `[TC_112] The second quantity of ${product.name} should be added`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart view",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.cartProductQuantity(
                                product.name,
                                shoppingCartData.quantities.two
                                    .displayedText
                            ),
                            `[TC_112] ${product.name} should display a quantity of 2 x`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    `Select Save for Later for ${product.name}`,
                    async () => {
                        await shoppingCartPage
                            .moveProductToSavedItems(
                                product.name
                            );
                    }
                );

                await test.step(
                    "Verify the product is removed from the active cart",
                    async () => {
                        await expect(
                            shoppingCartPage.cartProductRow(
                                product.name
                            ),
                            `[TC_112] ${product.name} should no longer be displayed in the active cart`
                        ).toHaveCount(0);

                        await expect(
                            shoppingCartPage.emptyCartMessage,
                            "[TC_112] The active cart should display Your cart is empty"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the product is displayed under Items saved for later",
                    async () => {
                        await expect(
                            shoppingCartPage.savedProductRow(
                                product.name
                            ),
                            `[TC_112] ${product.name} should be displayed under Items saved for later`
                        ).toHaveCount(1);

                        await expect(
                            shoppingCartPage.savedProductQuantity(
                                product.name,
                                shoppingCartData.quantities.two
                                    .displayedText
                            ),
                            `[TC_112] The saved quantity of ${product.name} should be 2 x`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.savedProductPrice(
                                product.name
                            ),
                            `[TC_112] The saved product unit price should be ${product.displayedPrice}`
                        ).toHaveText(
                            product.displayedPrice
                        );

                        await expect(
                            shoppingCartPage.savedProductCurrency(
                                product.name
                            ),
                            `[TC_112] The saved product currency should be ${product.currency}`
                        ).toHaveText(
                            product.currency
                        );

                        await expect(
                            shoppingCartPage.restoreToCartControl(
                                product.name
                            ),
                            `[TC_112] Add to Shopping Cart should be available for ${product.name}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the total becomes zero and Proceed is disabled",
                    async () => {
                        await expect(
                            shoppingCartPage.cartTotal,
                            "[TC_112] Saved products should not be included in the active cart total"
                        ).toHaveText(
                            shoppingCartData.totals.zero
                                .displayedText
                        );

                        await expect(
                            shoppingCartPage.proceedButton,
                            "[TC_112] Proceed should be disabled because there are no active cart products"
                        ).toBeDisabled();
                    }
                );
            }
        );

        test(
            "TC_113 - Verify the last saved product can be restored without affecting an existing active product",
            async ({
                cartWorkflowHelper,
                shoppingCartPage,
            }) => {
                const activeProduct =
                    shoppingCartData.products.beamBreakerB2;

                const savedProduct =
                    shoppingCartData.products.portableDvdPlayer;

                await test.step(
                    `Prepare the precondition with 1 x ${activeProduct.name} as an active item and 2 x ${savedProduct.name} saved for later`,
                    async () => {
                        await cartWorkflowHelper
                            .addAvailableProductsFromSameCategory(
                                shoppingCartData
                                    .categories.accessories,
                                [
                                    {
                                        name: activeProduct.name,
                                        quantity:
                                            shoppingCartData
                                                .quantities.one.value,
                                        addedToCartMessage:
                                            buildAddedToCartMessage(
                                                activeProduct.name
                                            ),
                                    },
                                    {
                                        name: savedProduct.name,
                                        quantity:
                                            shoppingCartData
                                                .quantities.two.value,
                                        addedToCartMessage:
                                            buildAddedToCartMessage(
                                                savedProduct.name
                                            ),
                                    },
                                ]
                            );

                        await expect(
                            shoppingCartPage.addedToCartMessage(
                                buildAddedToCartMessage(
                                    savedProduct.name
                                )
                            ),
                            `[TC_113] The second quantity of ${savedProduct.name} should be added`
                        ).toBeVisible();

                        await shoppingCartPage.openShoppingCart();

                        await shoppingCartPage
                            .moveProductToSavedItems(
                                savedProduct.name
                            );
                    }
                );

                await test.step(
                    "Review the active product displayed in the Items in Shopping Cart section",
                    async () => {
                        await expect(
                            shoppingCartPage.cartProductRow(
                                activeProduct.name
                            ),
                            `[TC_113] ${activeProduct.name} should remain as one active cart entry`
                        ).toHaveCount(1);

                        await expect(
                            shoppingCartPage.cartProductQuantity(
                                activeProduct.name,
                                shoppingCartData.quantities.one
                                    .displayedText
                            ),
                            `[TC_113] The quantity of ${activeProduct.name} should be displayed as 1 x`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductPrice(
                                activeProduct.name
                            ),
                            `[TC_113] The unit price of ${activeProduct.name} should be ${activeProduct.displayedPrice}`
                        ).toHaveText(
                            activeProduct.displayedPrice
                        );

                        await expect(
                            shoppingCartPage.cartProductCurrency(
                                activeProduct.name
                            ),
                            `[TC_113] The currency of ${activeProduct.name} should be ${activeProduct.currency}`
                        ).toHaveText(
                            activeProduct.currency
                        );
                    }
                );

                await test.step(
                    "Review the product displayed under Items saved for later",
                    async () => {
                        await expect(
                            shoppingCartPage.savedProductRow(
                                savedProduct.name
                            ),
                            `[TC_113] ${savedProduct.name} should be displayed under Items saved for later`
                        ).toHaveCount(1);

                        await expect(
                            shoppingCartPage.savedProductQuantity(
                                savedProduct.name,
                                shoppingCartData.quantities.two
                                    .displayedText
                            ),
                            `[TC_113] The saved quantity of ${savedProduct.name} should be displayed as 2 x`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.savedProductPrice(
                                savedProduct.name
                            ),
                            `[TC_113] The saved unit price of ${savedProduct.name} should be ${savedProduct.displayedPrice}`
                        ).toHaveText(
                            savedProduct.displayedPrice
                        );

                        await expect(
                            shoppingCartPage.savedProductCurrency(
                                savedProduct.name
                            ),
                            `[TC_113] The saved-product currency should be ${savedProduct.currency}`
                        ).toHaveText(
                            savedProduct.currency
                        );
                    }
                );

                await test.step(
                    "Review the active cart total before restoring the saved product",
                    async () => {
                        await expect(
                            shoppingCartPage.cartTotal,
                            `[TC_113] The active cart total should include only ${activeProduct.name} and display 679,00 EUR`
                        ).toHaveText(
                            shoppingCartData.totals
                                .oneBeamBreaker.displayedText
                        );
                    }
                );

                await test.step(
                    `Select Add to Shopping Cart for ${savedProduct.name}`,
                    async () => {
                        await shoppingCartPage
                            .restoreSavedProductToCart(
                                savedProduct.name
                            );
                    }
                );

                await test.step(
                    `Review ${activeProduct.name} in the Items in Shopping Cart section`,
                    async () => {
                        await expect(
                            shoppingCartPage.cartProductRow(
                                activeProduct.name
                            ),
                            `[TC_113] ${activeProduct.name} should remain as an active cart item`
                        ).toHaveCount(1);

                        await expect(
                            shoppingCartPage.cartProductQuantity(
                                activeProduct.name,
                                shoppingCartData.quantities.one
                                    .displayedText
                            ),
                            `[TC_113] The quantity of ${activeProduct.name} should remain 1 x`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Review the restored product in the Items in Shopping Cart section",
                    async () => {
                        await expect(
                            shoppingCartPage.cartProductRow(
                                savedProduct.name
                            ),
                            `[TC_113] ${savedProduct.name} should be restored as one active cart entry`
                        ).toHaveCount(1);

                        await expect(
                            shoppingCartPage.cartProductQuantity(
                                savedProduct.name,
                                shoppingCartData.quantities.two
                                    .displayedText
                            ),
                            `[TC_113] The restored quantity of ${savedProduct.name} should remain 2 x`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Review the unit price displayed for the restored product",
                    async () => {
                        await expect(
                            shoppingCartPage.cartProductPrice(
                                savedProduct.name
                            ),
                            `[TC_113] The restored product should retain the unit price ${savedProduct.displayedPrice}`
                        ).toHaveText(
                            savedProduct.displayedPrice
                        );

                        await expect(
                            shoppingCartPage.cartProductCurrency(
                                savedProduct.name
                            ),
                            `[TC_113] The restored product should retain the currency ${savedProduct.currency}`
                        ).toHaveText(
                            savedProduct.currency
                        );
                    }
                );

                await test.step(
                    "Review the Items saved for later area",
                    async () => {
                        await expect(
                            shoppingCartPage.savedProductRow(
                                savedProduct.name
                            ),
                            `[TC_113] ${savedProduct.name} should no longer be displayed under saved products`
                        ).toHaveCount(0);

                        await expect(
                            shoppingCartPage.noSavedItemsMessage,
                            '[TC_113] The saved-items section should display "No items saved for later"'
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Calculate the expected active cart total",
                    async () => {
                        const calculatedTotal =
                            activeProduct.unitPrice +
                            savedProduct.unitPrice *
                            shoppingCartData.quantities.two.value;

                        expect(
                            calculatedTotal,
                            "[TC_113] One Beam Breaker B-2 and two Portable DVD players should produce a calculated total of 1.578,98 EUR"
                        ).toBeCloseTo(
                            shoppingCartData.totals
                                .beamBreakerAndTwoPortableDvdPlayers
                                .amount,
                            2
                        );
                    }
                );

                await test.step(
                    "Review the updated active cart total",
                    async () => {
                        await expect(
                            shoppingCartPage.cartTotal,
                            "[TC_113] The updated active cart total should display 1.578,98 EUR"
                        ).toHaveText(
                            shoppingCartData.totals
                                .beamBreakerAndTwoPortableDvdPlayers
                                .displayedText
                        );
                    }
                );

                await test.step(
                    "Review the state of the Proceed button",
                    async () => {
                        await expect(
                            shoppingCartPage.proceedButton,
                            "[TC_113] Proceed should be enabled because active cart items are present"
                        ).toBeEnabled();
                    }
                );
            }
        );
        test(
            "TC_114 - Verify deleting a Saved for Later product permanently removes it from the cart",
            async ({
                cartWorkflowHelper,
                shoppingCartPage,
            }) => {
                const product =
                    shoppingCartData.products.portableDvdPlayer;

                await test.step(
                    `Prepare the precondition with 2 x ${product.name} saved for later`,
                    async () => {
                        await cartWorkflowHelper
                            .addAvailableProductsFromSameCategory(
                                shoppingCartData
                                    .categories.accessories,
                                [
                                    {
                                        name: product.name,
                                        quantity:
                                            shoppingCartData
                                                .quantities.two.value,
                                        addedToCartMessage:
                                            buildAddedToCartMessage(
                                                product.name
                                            ),
                                    },
                                ]
                            );

                        await expect(
                            shoppingCartPage.addedToCartMessage(
                                buildAddedToCartMessage(
                                    product.name
                                )
                            ),
                            `[TC_114] The second quantity of ${product.name} should be added`
                        ).toBeVisible();

                        await shoppingCartPage.openShoppingCart();

                        await shoppingCartPage
                            .moveProductToSavedItems(
                                product.name
                            );

                        await expect(
                            shoppingCartPage.savedProductRow(
                                product.name
                            ),
                            `[TC_114] ${product.name} should be displayed under saved products`
                        ).toHaveCount(1);
                    }
                );

                await test.step(
                    "Enter Edit Cart mode",
                    async () => {
                        await shoppingCartPage.openEditCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[TC_114] The cart heading should change to Edit Cart"
                        ).toHaveText(
                            shoppingCartData.headings.editCart
                        );

                        await expect(
                            shoppingCartPage
                                .savedProductDeleteButton(
                                    product.name
                                ),
                            `[TC_114] A Delete control should be displayed for the saved ${product.name}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    `Select Delete for the saved ${product.name}`,
                    async () => {
                        await shoppingCartPage
                            .selectSavedProductDelete(
                                product.name
                            );

                        await expect(
                            shoppingCartPage.dialogHeading(
                                shoppingCartData.deletionDialog
                                    .heading
                            ),
                            "[TC_114] A Confirmation dialog should be displayed"
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.dialogMessage(
                                shoppingCartData.deletionDialog
                                    .message
                            ),
                            "[TC_114] The saved-entry deletion confirmation message should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Confirm deletion of the saved product",
                    async () => {
                        await shoppingCartPage.selectDialogAction(
                            shoppingCartData.deletionDialog
                                .actions.delete
                        );

                        await expect(
                            shoppingCartPage.visibleAlertDialog,
                            "[TC_114] The confirmation dialog should close after selecting Delete"
                        ).toBeHidden();

                        await expect(
                            shoppingCartPage.savedProductRow(
                                product.name
                            ),
                            `[TC_114] ${product.name} should be removed from the saved-products list`
                        ).toHaveCount(0);
                    }
                );

                await test.step(
                    "Save the cart changes",
                    async () => {
                        await shoppingCartPage.saveCartChanges();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[TC_114] The Shopping Cart view should be displayed after saving changes"
                        ).toHaveText(
                            shoppingCartData.headings.shoppingCart
                        );
                    }
                );

                await test.step(
                    "Verify both the active cart and saved-items section are empty",
                    async () => {
                        await expect(
                            shoppingCartPage.emptyCartMessage,
                            "[TC_114] The active cart should display Your cart is empty"
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.noSavedItemsMessage,
                            "[TC_114] The saved-items section should display No items saved for later"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the cart total is zero and Proceed is disabled",
                    async () => {
                        await expect(
                            shoppingCartPage.cartTotal,
                            "[TC_114] The cart total should display 0,00 EUR"
                        ).toHaveText(
                            shoppingCartData.totals.zero
                                .displayedText
                        );

                        await expect(
                            shoppingCartPage.proceedButton,
                            "[TC_114] Proceed should be disabled because no active products remain"
                        ).toBeDisabled();
                    }
                );
            }
        );
        test(
            "TC_115 - Verify selecting a shopping cart entry opens the correct Product Details while preserving the cart",
            async ({
                productWorkflowHelper,
                productDetailsPage,
                shoppingCartPage,
            }) => {
                const product =
                    shoppingCartData.products.flatWatchHD41;

                await test.step(
                    `Prepare the precondition with 1 x ${product.name} in the shopping cart`,
                    async () => {
                        await productWorkflowHelper
                            .addProductFromCatalog(
                                shoppingCartData
                                    .categories.flatScreenTvs,
                                product.name
                            );

                        await expect(
                            productDetailsPage.productName(
                                product.name
                            ),
                            `[TC_115] The Product Details view should be displayed for ${product.name}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.addedToCartMessage(
                                buildAddedToCartMessage(
                                    product.name
                                )
                            ),
                            `[TC_115] ${product.name} should be added while preparing the cart precondition`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart view",
                    async () => {
                        await shoppingCartPage
                            .openShoppingCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[TC_115] The Shopping Cart view should be displayed"
                        ).toHaveText(
                            shoppingCartData.headings
                                .shoppingCart
                        );
                    }
                );

                await test.step(
                    "Review the initial shopping cart entry",
                    async () => {
                        await expect(
                            shoppingCartPage.cartProductRow(
                                product.name
                            ),
                            `[TC_115] ${product.name} should be displayed as one shopping cart entry`
                        ).toHaveCount(1);

                        await expect(
                            shoppingCartPage.cartProductQuantity(
                                product.name,
                                shoppingCartData.quantities.one
                                    .displayedText
                            ),
                            `[TC_115] The shopping cart quantity of ${product.name} should be 1 x`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductPrice(
                                product.name
                            ),
                            `[TC_115] The shopping cart unit price of ${product.name} should be ${product.displayedPrice}`
                        ).toHaveText(
                            product.displayedPrice
                        );

                        await expect(
                            shoppingCartPage.cartProductCurrency(
                                product.name
                            ),
                            `[TC_115] The shopping cart currency of ${product.name} should be ${product.currency}`
                        ).toHaveText(
                            product.currency
                        );

                        await expect(
                            shoppingCartPage.cartTotal,
                            "[TC_115] The initial shopping cart total should be 899,00 EUR"
                        ).toHaveText(
                            shoppingCartData.totals
                                .oneFlatWatchHD41
                                .displayedText
                        );
                    }
                );

                await test.step(
                    `Select the ${product.name} shopping cart entry`,
                    async () => {
                        await shoppingCartPage
                            .openProductDetailsFromCart(
                                product.name
                            );

                        await expect(
                            productDetailsPage.productName(
                                product.name
                            ),
                            `[TC_115] Selecting ${product.name} from the cart should open its Product Details view`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Review the product name in the Product Details view",
                    async () => {
                        await expect(
                            productDetailsPage.productName(
                                product.name
                            ),
                            `[TC_115] The Product Details view should display the product name ${product.name}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Review the product price and currency",
                    async () => {
                        await expect(
                            productDetailsPage.productPrice(
                                product.name,
                                product.detailsDisplayedPrice
                            ),
                            `[TC_115] The Product Details price of ${product.name} should be ${product.detailsDisplayedPrice}`
                        ).toBeVisible();

                        await expect(
                            productDetailsPage.productCurrency(
                                product.name,
                                product.currency
                            ),
                            `[TC_115] The Product Details currency of ${product.name} should be ${product.currency}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Review the product supplier",
                    async () => {
                        await expect(
                            productDetailsPage.productSupplier(
                                product.name,
                                product.supplier
                            ),
                            `[TC_115] The supplier of ${product.name} should be ${product.supplier}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Review the product availability status",
                    async () => {
                        await expect(
                            productDetailsPage.productStatus(
                                product.name,
                                product.status
                            ),
                            `[TC_115] ${product.name} should be displayed as ${product.status}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Review the product description",
                    async () => {
                        await expect(
                            productDetailsPage
                                .productDescription(
                                    product.name,
                                    product.description
                                ),
                            `[TC_115] The correct description should be displayed for ${product.name}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Review the product weight",
                    async () => {
                        await expect(
                            productDetailsPage.productWeight(
                                product.name,
                                product.weight
                            ),
                            `[TC_115] The weight of ${product.name} should be displayed as ${product.weight}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Review the product measurements",
                    async () => {
                        const productInformation =
                            productDetailsPage.productInformation(
                                product.name
                            );

                        await expect(
                            productInformation,
                            `[TC_115] The width of ${product.name} should be displayed as ${product.measures.width}`
                        ).toContainText(
                            product.measures.width
                        );
                        await expect(
                            productInformation,
                            `[TC_115] The depth of ${product.name} should be displayed as ${product.measures.depth}`
                        ).toContainText(
                            product.measures.depth
                        );

                        await expect(
                            productInformation,
                            `[TC_115] The height of ${product.name} should be displayed as ${product.measures.height}`
                        ).toContainText(
                            product.measures.height
                        );
                    }
                );
                await test.step(
                    "Review the product image and Add to Cart button",
                    async () => {
                        await expect(
                            productDetailsPage.productImage,
                            `[TC_115] The product image should be displayed for ${product.name}`
                        ).toBeVisible();

                        await expect(
                            productDetailsPage.addToCartButton,
                            `[TC_115] The Add to Cart button should be displayed for ${product.name}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the Shopping Cart panel remains open and unchanged",
                    async () => {
                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[TC_115] The Shopping Cart panel should remain open after opening Product Details"
                        ).toHaveText(
                            shoppingCartData.headings
                                .shoppingCart
                        );

                        await expect(
                            shoppingCartPage.cartProductRow(
                                product.name
                            ),
                            `[TC_115] ${product.name} should remain as one shopping cart entry`
                        ).toHaveCount(1);

                        await expect(
                            shoppingCartPage.cartProductQuantity(
                                product.name,
                                shoppingCartData.quantities.one
                                    .displayedText
                            ),
                            `[TC_115] The shopping cart quantity should remain 1 x`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductPrice(
                                product.name
                            ),
                            `[TC_115] The shopping cart unit price should remain ${product.displayedPrice}`
                        ).toHaveText(
                            product.displayedPrice
                        );

                        await expect(
                            shoppingCartPage.cartProductCurrency(
                                product.name
                            ),
                            `[TC_115] The shopping cart currency should remain ${product.currency}`
                        ).toHaveText(
                            product.currency
                        );

                        await expect(
                            shoppingCartPage.cartTotal,
                            "[TC_115] The shopping cart total should remain 899,00 EUR"
                        ).toHaveText(
                            shoppingCartData.totals
                                .oneFlatWatchHD41
                                .displayedText
                        );

                        await expect(
                            shoppingCartPage.proceedButton,
                            "[TC_115] Proceed should remain enabled because the active cart entry is unchanged"
                        ).toBeEnabled();
                    }
                );
            }
        );
        test(
            "TC_116 - Verify moving one of two active products to Items saved for later retains the other active product",
            async ({
                cartWorkflowHelper,
                shoppingCartPage,
            }) => {
                const movedProduct =
                    shoppingCartData.products.portableDvdPlayer;

                const retainedProduct =
                    shoppingCartData.products.beamBreakerB2;

                await test.step(
                    `Prepare the precondition with 1 x ${movedProduct.name} and 1 x ${retainedProduct.name} as active cart items`,
                    async () => {
                        await cartWorkflowHelper
                            .addAvailableProductsFromSameCategory(
                                shoppingCartData
                                    .categories.accessories,
                                [
                                    {
                                        name: movedProduct.name,
                                        quantity:
                                            shoppingCartData
                                                .quantities.one.value,
                                        addedToCartMessage:
                                            buildAddedToCartMessage(
                                                movedProduct.name
                                            ),
                                    },
                                    {
                                        name: retainedProduct.name,
                                        quantity:
                                            shoppingCartData
                                                .quantities.one.value,
                                        addedToCartMessage:
                                            buildAddedToCartMessage(
                                                retainedProduct.name
                                            ),
                                    },
                                ]
                            );

                        await expect(
                            shoppingCartPage.addedToCartMessage(
                                buildAddedToCartMessage(
                                    retainedProduct.name
                                )
                            ),
                            `[TC_116] ${retainedProduct.name} should be added while preparing the cart precondition`
                        ).toBeVisible();

                        await shoppingCartPage.openShoppingCart();
                    }
                );

                await test.step(
                    "Review the current active cart total",
                    async () => {
                        await expect(
                            shoppingCartPage.cartTotal,
                            "[TC_116] The initial active cart total should display 1.128,99 EUR"
                        ).toHaveText(
                            shoppingCartData.totals
                                .portableDvdAndBeamBreaker
                                .displayedText
                        );
                    }
                );

                await test.step(
                    `Select Save for Later for ${movedProduct.name}`,
                    async () => {
                        await shoppingCartPage
                            .moveProductToSavedItems(
                                movedProduct.name
                            );
                    }
                );

                await test.step(
                    `Review the Items in Shopping Cart section for ${movedProduct.name}`,
                    async () => {
                        await expect(
                            shoppingCartPage.cartProductRow(
                                movedProduct.name
                            ),
                            `[TC_116] ${movedProduct.name} should no longer be displayed as an active cart item`
                        ).toHaveCount(0);
                    }
                );

                await test.step(
                    "Review the remaining active product",
                    async () => {
                        await expect(
                            shoppingCartPage.cartProductRow(
                                retainedProduct.name
                            ),
                            `[TC_116] ${retainedProduct.name} should remain as one active cart entry`
                        ).toHaveCount(1);

                        await expect(
                            shoppingCartPage.cartProductQuantity(
                                retainedProduct.name,
                                shoppingCartData.quantities.one
                                    .displayedText
                            ),
                            `[TC_116] The quantity of ${retainedProduct.name} should remain 1 x`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductPrice(
                                retainedProduct.name
                            ),
                            `[TC_116] The unit price of ${retainedProduct.name} should remain ${retainedProduct.displayedPrice}`
                        ).toHaveText(
                            retainedProduct.displayedPrice
                        );

                        await expect(
                            shoppingCartPage.cartProductCurrency(
                                retainedProduct.name
                            ),
                            `[TC_116] The currency of ${retainedProduct.name} should remain ${retainedProduct.currency}`
                        ).toHaveText(
                            retainedProduct.currency
                        );
                    }
                );

                await test.step(
                    "Review the product displayed under Items saved for later",
                    async () => {
                        await expect(
                            shoppingCartPage.savedProductRow(
                                movedProduct.name
                            ),
                            `[TC_116] ${movedProduct.name} should be displayed under Items saved for later`
                        ).toHaveCount(1);

                        await expect(
                            shoppingCartPage.savedProductQuantity(
                                movedProduct.name,
                                shoppingCartData.quantities.one
                                    .displayedText
                            ),
                            `[TC_116] The saved quantity of ${movedProduct.name} should be 1 x`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.savedProductPrice(
                                movedProduct.name
                            ),
                            `[TC_116] The saved unit price of ${movedProduct.name} should be ${movedProduct.displayedPrice}`
                        ).toHaveText(
                            movedProduct.displayedPrice
                        );

                        await expect(
                            shoppingCartPage.savedProductCurrency(
                                movedProduct.name
                            ),
                            `[TC_116] The saved-product currency should be ${movedProduct.currency}`
                        ).toHaveText(
                            movedProduct.currency
                        );
                    }
                );

                await test.step(
                    "Review the updated active cart total",
                    async () => {
                        await expect(
                            shoppingCartPage.cartTotal,
                            `[TC_116] The active cart total should exclude ${movedProduct.name} and display 679,00 EUR`
                        ).toHaveText(
                            shoppingCartData.totals
                                .oneBeamBreaker.displayedText
                        );
                    }
                );

                await test.step(
                    "Review the state of the Proceed button",
                    async () => {
                        await expect(
                            shoppingCartPage.proceedButton,
                            `[TC_116] Proceed should remain enabled because ${retainedProduct.name} remains active`
                        ).toBeEnabled();
                    }
                );
            }
        );
    }
);