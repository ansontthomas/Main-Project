import { test, expect, } from "../pages/shoppingCartFixture";

import { shoppingCartData, e2eCheckoutData, catalogSearchData, productDetailsData, productComparisonData, productFiltersData,homePageData,addToCartData } from "../testData";
import { buildAddedToCartMessage, } from "../../helper/messageUtility";
import { generateFutureExpirationDate } from "../../helper/dateUtility";
import { convertDisplayedPriceToNumber } from "../../helper/priceUtility";
test.describe(
    "E2E | Product Purchase @e2e @regression",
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
                            "The Shopping Cart application home page should be displayed"
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_001 - Verify shopper completes a normal purchase using Credit Card",
            async ({
                homePage,
                productWorkflowHelper,
                productDetailsPage,
                shoppingCartPage,
                checkoutPage,
                checkoutWorkflowHelper,
                orderCompletedPage,
            }) => {
                const product =
                    shoppingCartData.products
                        .flatWatchHD41;

                const quantity =
                    shoppingCartData.quantities.one;

                const expectedTotal =
                    shoppingCartData.totals
                        .oneFlatWatchHD41;

                const creditCard =
                    e2eCheckoutData.creditCard;

                const invoiceAddress =
                    e2eCheckoutData.invoiceAddress;

                const expirationDate =
                    generateFutureExpirationDate(
                        creditCard.expirationYearsAhead
                    );

                await test.step(
                    `Open the Flat Screen TVs category and select ${product.name}`,
                    async () => {
                        await productWorkflowHelper
                            .openProductFromCategory(
                                shoppingCartData.categories
                                    .flatScreenTvs,
                                product.name
                            );

                        await expect(
                            productDetailsPage.productName(
                                product.name
                            ),
                            `[E2E_TC_001] The Product Details view should display ${product.name}`
                        ).toBeVisible();

                        await expect(
                            productDetailsPage.productStatus(
                                product.name,
                                product.status
                            ),
                            `[E2E_TC_001] ${product.name} should be displayed as ${product.status}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    `Add ${product.name} to the Shopping Cart`,
                    async () => {
                        await productDetailsPage
                            .addProductToCart();

                        await expect(
                            shoppingCartPage
                                .addedToCartMessage(
                                    buildAddedToCartMessage(
                                        product.name
                                    )
                                ),
                            `[E2E_TC_001] A confirmation message should indicate that ${product.name} was added to the Shopping Cart`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and review the active cart item",
                    async () => {
                        await shoppingCartPage
                            .openShoppingCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[E2E_TC_001] The Shopping Cart view should be displayed"
                        ).toHaveText(
                            shoppingCartData.headings
                                .shoppingCart
                        );

                        await expect(
                            shoppingCartPage.cartProductName(
                                product.name
                            ),
                            `[E2E_TC_001] ${product.name} should be displayed in the Shopping Cart`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage
                                .cartProductQuantity(
                                    product.name,
                                    quantity.displayedText
                                ),
                            `[E2E_TC_001] ${product.name} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartTotal,
                            `[E2E_TC_001] The Shopping Cart total should be ${expectedTotal.displayedText}`
                        ).toHaveText(
                            expectedTotal.displayedText
                        );
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(
                            shoppingCartPage.proceedButton,
                            "[E2E_TC_001] The Proceed button should be enabled"
                        ).toBeEnabled();

                        await shoppingCartPage
                            .selectProceed();

                        await checkoutPage
                            .waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutHeading,
                            "[E2E_TC_001] The Checkout view should be displayed"
                        ).toHaveText(
                            shoppingCartData.headings
                                .checkout
                        );
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(
                            checkoutPage.checkoutProductName(
                                product.name
                            ),
                            `[E2E_TC_001] The Checkout Items stage should display ${product.name}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage
                                .checkoutProductQuantity(
                                    product.name,
                                    quantity.displayedText
                                ),
                            `[E2E_TC_001] The Checkout Items stage should display ${product.name} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_001] The Checkout total should be ${expectedTotal.displayedText}`
                        ).toHaveText(
                            expectedTotal.displayedText
                        );
                    }
                );

                await test.step(
                    "Complete the Credit Card checkout details",
                    async () => {
                        await checkoutWorkflowHelper
                            .completeCreditCardDetails({
                                cardholderName:
                                    creditCard.cardholderName,

                                cardNumber:
                                    creditCard.cardNumber,

                                securityCode:
                                    creditCard.securityCode,

                                expirationDate,
                            });

                        await expect(
                            checkoutPage.invoiceAddressStep,
                            "[E2E_TC_001] The Invoice Address stage should be displayed after entering valid Credit Card details"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Enter the Invoice Address and use it as the Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper
                            .completeInvoiceAddress(
                                invoiceAddress
                            );

                        await expect(
                            checkoutPage.invoiceAddressInput,
                            "[E2E_TC_001] The Invoice Address field should display the entered address"
                        ).toHaveValue(
                            invoiceAddress.address
                        );

                        await expect(
                            checkoutPage.invoiceCityInput,
                            "[E2E_TC_001] The Invoice City field should display the entered city"
                        ).toHaveValue(
                            invoiceAddress.city
                        );

                        await expect(
                            checkoutPage
                                .invoiceZipCodeInput,
                            "[E2E_TC_001] The Invoice ZIP Code field should display the entered ZIP code"
                        ).toHaveValue(
                            invoiceAddress.zipCode
                        );

                        await expect(
                            checkoutPage
                                .invoiceCountryInput,
                            "[E2E_TC_001] The Invoice Country field should display the entered country"
                        ).toHaveValue(
                            invoiceAddress.country
                        );

                        await expect(
                            checkoutPage
                                .differentShippingAddressCheckbox,
                            "[E2E_TC_001] Use Different Address for Delivery should remain unselected"
                        ).not.toBeChecked();

                        await checkoutPage
                            .continueWithInvoiceAddressAsShippingAddress();

                        await expect(
                            checkoutPage.deliveryTypeStep,
                            "[E2E_TC_001] The Delivery Type stage should be displayed without opening a separate Shipping Address stage"
                        ).toBeVisible();

                        await expect(
                            checkoutPage
                                .defaultStandardDeliveryOption,
                            "[E2E_TC_001] Standard should be displayed as the default delivery type"
                        ).toHaveText(
                            e2eCheckoutData.deliveryType
                        );
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper
                            .openOrderSummary();

                        await expect(
                            checkoutPage.summaryProductRow(
                                product.name
                            ),
                            `[E2E_TC_001] The Order Summary should display ${product.name}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryProductRow(
                                product.name
                            ),
                            `[E2E_TC_001] The Order Summary should display ${product.name} with quantity ${quantity.displayedText}`
                        ).toContainText(
                            quantity.displayedText
                        );

                        await expect(
                            checkoutPage.summaryTotal,
                            `[E2E_TC_001] The final payable amount should be ${expectedTotal.displayedText}`
                        ).toHaveText(
                            expectedTotal.displayedText
                        );

                        await expect(
                            checkoutPage
                                .summaryPaymentTypeSection,
                            "[E2E_TC_001] The Order Summary should display Credit Card as the payment type"
                        ).toContainText(
                            e2eCheckoutData.paymentType
                        );

                        await expect(
                            checkoutPage
                                .summaryCreditCardSection,
                            "[E2E_TC_001] The Order Summary should display the entered Cardholder's Name"
                        ).toContainText(
                            creditCard.cardholderName
                        );

                        await expect(
                            checkoutPage
                                .summaryInvoiceAddressSection,
                            "[E2E_TC_001] The Order Summary should display the Invoice Address"
                        ).toContainText(
                            invoiceAddress.address
                        );

                        await expect(
                            checkoutPage
                                .summaryInvoiceAddressSection,
                            "[E2E_TC_001] The Order Summary should display the Invoice City"
                        ).toContainText(
                            invoiceAddress.city
                        );

                        await expect(
                            checkoutPage
                                .summaryInvoiceAddressSection,
                            "[E2E_TC_001] The Order Summary should display the Invoice ZIP Code"
                        ).toContainText(
                            invoiceAddress.zipCode
                        );

                        await expect(
                            checkoutPage
                                .summaryInvoiceAddressSection,
                            "[E2E_TC_001] The Order Summary should display the Invoice Country"
                        ).toContainText(
                            invoiceAddress.country
                        );

                        await expect(
                            checkoutPage
                                .summaryDeliveryTypeSection,
                            "[E2E_TC_001] The Order Summary should display Standard delivery"
                        ).toContainText(
                            e2eCheckoutData.deliveryType
                        );

                        await expect(
                            checkoutPage
                                .summaryShippingAddressSection,
                            "[E2E_TC_001] The Shipping Address should be shown as the Invoice Address"
                        ).toContainText(
                            e2eCheckoutData
                                .sameAsInvoiceAddressText
                        );
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();

                        await expect(
                            checkoutPage
                                .orderConfirmationMessage,
                            "[E2E_TC_001] The order-submission confirmation message should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderSubmission
                                .confirmationMessage
                        );
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage
                            .confirmOrderSubmission();

                        await orderCompletedPage
                            .waitForOrderCompletedPage();

                        await expect(
                            orderCompletedPage
                                .orderCompletedText,
                            "[E2E_TC_001] The Order Completed page should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion
                                .completedText
                        );

                        await expect(
                            orderCompletedPage
                                .thankYouHeading,
                            "[E2E_TC_001] The order-completion thank-you message should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion
                                .thankYouMessage
                        );

                        await expect(
                            orderCompletedPage
                                .confirmationEmailLink,
                            "[E2E_TC_001] The confirmation email information should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion
                                .confirmationEmail
                        );

                        const orderNumberDetails =
                            await orderCompletedPage
                                .orderNumberDetails
                                .innerText();

                        const generatedOrderNumber =
                            orderNumberDetails
                                .replace(
                                    e2eCheckoutData
                                        .orderCompletion
                                        .orderNumberLabel,
                                    ""
                                )
                                .trim();

                        expect(
                            generatedOrderNumber,
                            "[E2E_TC_001] A non-empty order number should be generated"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage
                            .returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_001] The application home page should be displayed after selecting Return to Shop"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage
                            .openShoppingCart();

                        await expect(
                            shoppingCartPage
                                .emptyCartMessage,
                            "[E2E_TC_001] The active Shopping Cart should be empty after the order is completed"
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_002 - Verify shopper completes a purchase from Promoted Items using Credit Card",
            async ({
                homePage,
                shoppingCartPage,
                checkoutPage,
                checkoutWorkflowHelper,
                orderCompletedPage,
            }) => {
                let promotedProductName = "";
                let expectedTotal = "";

                const quantity =
                    shoppingCartData.quantities.one;

                const creditCard =
                    e2eCheckoutData.creditCard;

                const invoiceAddress =
                    e2eCheckoutData.invoiceAddress;

                const expirationDate =
                    generateFutureExpirationDate(
                        creditCard.expirationYearsAhead
                    );

                await test.step(
                    "Identify an Available product displayed in the Promoted Items section",
                    async () => {
                        const availableProductCard =
                            homePage
                                .firstAvailablePromotedProductCard();

                        await expect(
                            homePage.promotedItemsHeading,
                            "[E2E_TC_002] The Promoted Items section should be displayed"
                        ).toBeVisible();

                        await expect(
                            availableProductCard,
                            "[E2E_TC_002] At least one Available promoted product should be displayed"
                        ).toBeVisible();

                        await expect(
                            homePage
                                .firstAvailablePromotedProductStatus(),
                            "[E2E_TC_002] The identified promoted product should have the status Available"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Add the identified Available promoted product to the Shopping Cart",
                    async () => {
                        promotedProductName =
                            await homePage
                                .addFirstAvailablePromotedProductToCart();

                        expect(
                            promotedProductName,
                            "[E2E_TC_002] The name of the selected promoted product should be captured"
                        ).not.toBe("");

                        await expect(
                            shoppingCartPage
                                .addedToCartMessage(
                                    buildAddedToCartMessage(
                                        promotedProductName
                                    )
                                ),
                            `[E2E_TC_002] A confirmation message should indicate that ${promotedProductName} was added to the Shopping Cart`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and review the promoted product",
                    async () => {
                        await shoppingCartPage
                            .openShoppingCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[E2E_TC_002] The Shopping Cart view should be displayed"
                        ).toHaveText(
                            shoppingCartData
                                .headings.shoppingCart
                        );

                        await expect(
                            shoppingCartPage
                                .cartProductName(
                                    promotedProductName
                                ),
                            `[E2E_TC_002] ${promotedProductName} should be displayed in the Shopping Cart`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage
                                .cartProductQuantity(
                                    promotedProductName,
                                    quantity.displayedText
                                ),
                            `[E2E_TC_002] ${promotedProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        expectedTotal = (
                            await shoppingCartPage
                                .cartTotal
                                .innerText()
                        ).trim();

                        expect(
                            expectedTotal,
                            "[E2E_TC_002] The Shopping Cart should display a non-empty total"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(
                            shoppingCartPage.proceedButton,
                            "[E2E_TC_002] The Proceed button should be enabled"
                        ).toBeEnabled();

                        await shoppingCartPage
                            .selectProceed();

                        await checkoutPage
                            .waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutHeading,
                            "[E2E_TC_002] The Checkout view should be displayed"
                        ).toHaveText(
                            shoppingCartData
                                .headings.checkout
                        );
                    }
                );

                await test.step(
                    "Review the promoted product at the Checkout Items stage",
                    async () => {
                        await expect(
                            checkoutPage
                                .checkoutProductName(
                                    promotedProductName
                                ),
                            `[E2E_TC_002] The Checkout Items stage should display ${promotedProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage
                                .checkoutProductQuantity(
                                    promotedProductName,
                                    quantity.displayedText
                                ),
                            `[E2E_TC_002] The Checkout Items stage should display ${promotedProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_002] The Checkout total should remain ${expectedTotal}`
                        ).toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card checkout details",
                    async () => {
                        await checkoutWorkflowHelper
                            .completeCreditCardDetails({
                                cardholderName:
                                    creditCard.cardholderName,

                                cardNumber:
                                    creditCard.cardNumber,

                                securityCode:
                                    creditCard.securityCode,

                                expirationDate,
                            });

                        await expect(
                            checkoutPage.invoiceAddressStep,
                            "[E2E_TC_002] The Invoice Address stage should be displayed after entering valid Credit Card details"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Enter the Invoice Address and use it as the Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper
                            .completeInvoiceAddress(
                                invoiceAddress
                            );

                        await expect(
                            checkoutPage
                                .invoiceAddressInput,
                            "[E2E_TC_002] The Invoice Address field should display the entered address"
                        ).toHaveValue(
                            invoiceAddress.address
                        );

                        await expect(
                            checkoutPage.invoiceCityInput,
                            "[E2E_TC_002] The Invoice City field should display the entered city"
                        ).toHaveValue(
                            invoiceAddress.city
                        );

                        await expect(
                            checkoutPage
                                .invoiceZipCodeInput,
                            "[E2E_TC_002] The Invoice ZIP Code field should display the entered ZIP code"
                        ).toHaveValue(
                            invoiceAddress.zipCode
                        );

                        await expect(
                            checkoutPage
                                .invoiceCountryInput,
                            "[E2E_TC_002] The Invoice Country field should display the entered country"
                        ).toHaveValue(
                            invoiceAddress.country
                        );

                        await expect(
                            checkoutPage
                                .differentShippingAddressCheckbox,
                            "[E2E_TC_002] Use Different Address for Delivery should remain unselected"
                        ).not.toBeChecked();

                        await checkoutPage
                            .continueWithInvoiceAddressAsShippingAddress();

                        await expect(
                            checkoutPage.deliveryTypeStep,
                            "[E2E_TC_002] The Delivery Type stage should be displayed"
                        ).toBeVisible();

                        await expect(
                            checkoutPage
                                .defaultStandardDeliveryOption,
                            "[E2E_TC_002] Standard should be displayed as the default delivery type"
                        ).toHaveText(
                            e2eCheckoutData.deliveryType
                        );
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper
                            .openOrderSummary();

                        await expect(
                            checkoutPage
                                .summaryProductRow(
                                    promotedProductName
                                ),
                            `[E2E_TC_002] The Order Summary should display ${promotedProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage
                                .summaryProductRow(
                                    promotedProductName
                                ),
                            `[E2E_TC_002] The Order Summary should display ${promotedProductName} with quantity ${quantity.displayedText}`
                        ).toContainText(
                            quantity.displayedText
                        );

                        await expect(
                            checkoutPage.summaryTotal,
                            `[E2E_TC_002] The final payable amount should remain ${expectedTotal}`
                        ).toHaveText(expectedTotal);

                        await expect(
                            checkoutPage
                                .summaryPaymentTypeSection,
                            "[E2E_TC_002] The Order Summary should display Credit Card as the payment type"
                        ).toContainText(
                            e2eCheckoutData.paymentType
                        );

                        await expect(
                            checkoutPage
                                .summaryCreditCardSection,
                            "[E2E_TC_002] The Order Summary should display the entered Cardholder's Name"
                        ).toContainText(
                            creditCard.cardholderName
                        );

                        await expect(
                            checkoutPage
                                .summaryInvoiceAddressSection,
                            "[E2E_TC_002] The Order Summary should display the entered Invoice Address"
                        ).toContainText(
                            invoiceAddress.address
                        );

                        await expect(
                            checkoutPage
                                .summaryInvoiceAddressSection,
                            "[E2E_TC_002] The Order Summary should display the Invoice City"
                        ).toContainText(
                            invoiceAddress.city
                        );

                        await expect(
                            checkoutPage
                                .summaryInvoiceAddressSection,
                            "[E2E_TC_002] The Order Summary should display the Invoice ZIP Code"
                        ).toContainText(
                            invoiceAddress.zipCode
                        );

                        await expect(
                            checkoutPage
                                .summaryInvoiceAddressSection,
                            "[E2E_TC_002] The Order Summary should display the Invoice Country"
                        ).toContainText(
                            invoiceAddress.country
                        );

                        await expect(
                            checkoutPage
                                .summaryDeliveryTypeSection,
                            "[E2E_TC_002] The Order Summary should display Standard delivery"
                        ).toContainText(
                            e2eCheckoutData.deliveryType
                        );

                        await expect(
                            checkoutPage
                                .summaryShippingAddressSection,
                            "[E2E_TC_002] The Shipping Address should be shown as the Invoice Address"
                        ).toContainText(
                            e2eCheckoutData
                                .sameAsInvoiceAddressText
                        );
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();

                        await expect(
                            checkoutPage
                                .orderConfirmationMessage,
                            "[E2E_TC_002] The order-submission confirmation message should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderSubmission
                                .confirmationMessage
                        );
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage
                            .confirmOrderSubmission();

                        await orderCompletedPage
                            .waitForOrderCompletedPage();

                        await expect(
                            orderCompletedPage
                                .orderCompletedText,
                            "[E2E_TC_002] The Order Completed page should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion
                                .completedText
                        );

                        await expect(
                            orderCompletedPage
                                .thankYouHeading,
                            "[E2E_TC_002] The order-completion thank-you message should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion
                                .thankYouMessage
                        );

                        await expect(
                            orderCompletedPage
                                .confirmationEmailLink,
                            "[E2E_TC_002] The confirmation email information should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion
                                .confirmationEmail
                        );

                        const orderNumberDetails =
                            await orderCompletedPage
                                .orderNumberDetails
                                .innerText();

                        const generatedOrderNumber =
                            orderNumberDetails
                                .replace(
                                    e2eCheckoutData
                                        .orderCompletion
                                        .orderNumberLabel,
                                    ""
                                )
                                .trim();

                        expect(
                            generatedOrderNumber,
                            "[E2E_TC_002] A non-empty order number should be generated"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage
                            .returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_002] The application home page should be displayed after selecting Return to Shop"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage
                            .openShoppingCart();

                        await expect(
                            shoppingCartPage
                                .emptyCartMessage,
                            "[E2E_TC_002] The active Shopping Cart should be empty after the order is completed"
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_003 - Verify shopper completes a purchase from Recently Viewed Items using Credit Card",
            async ({
                homePage,
                productDetailsPage,
                productCatalogPage,
                catalogSearchPage,
                productListPage,
                productFiltersPage,
                productComparisonPage,
                shoppingCartPage,
                checkoutPage,
                orderCompletedPage,
                productWorkflowHelper,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
                checkoutWorkflowHelper,
            }) => {
                const productName = homePageData.products.recentlyViewed;
                const productStatus = addToCartData.products.recentlyViewed.status;

                await test.step(
                    "Select the available product from Recently Viewed Items",
                    async () => {
                        await expect(homePage.recentlyViewedItemsHeading, "[E2E_TC_003] The Recently Viewed Items section should be displayed").toBeVisible();
                        await expect(homePage.recentlyViewedProductCard(productName), `[E2E_TC_003] ${productName} should be displayed in Recently Viewed Items`).toBeVisible();
                        await expect(homePage.recentlyViewedProductStatus(productName, productStatus), `[E2E_TC_003] ${productName} should be displayed as ${productStatus}`).toBeVisible();
                        await homePage.addRecentlyViewedProductToCart(productName);
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(productName)), `[E2E_TC_003] A confirmation message should indicate that ${productName} was added to the Shopping Cart`).toBeVisible();
                    }
                );

                let expectedTotal = "";
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);

                await test.step(
                    "Open the Shopping Cart and review the selected product",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_003] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                        await expect(shoppingCartPage.cartProductName(productName), `[E2E_TC_003] ${productName} should be displayed in the Shopping Cart`).toBeVisible();
                        await expect(shoppingCartPage.cartProductQuantity(productName, quantity.displayedText), `[E2E_TC_003] ${productName} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(expectedTotal, "[E2E_TC_003] The Shopping Cart should display a non-empty total").not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(shoppingCartPage.proceedButton, "[E2E_TC_003] The Proceed button should be enabled").toBeEnabled();
                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();
                        await expect(checkoutPage.checkoutHeading, "[E2E_TC_003] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(checkoutPage.checkoutProductName(productName), `[E2E_TC_003] Checkout should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.checkoutProductQuantity(productName, quantity.displayedText), `[E2E_TC_003] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                        await expect(checkoutPage.checkoutTotal, "[E2E_TC_003] The Checkout total should match the Shopping Cart total").toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });
                        await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_003] The Invoice Address stage should be displayed after valid Credit Card details").toBeVisible();
                    }
                );

                await test.step(
                    "Complete the address and delivery stages",
                    async () => {
                        await checkoutWorkflowHelper.continueWithInvoiceAddressAsShipping(invoiceAddress);
                        await expect(checkoutPage.differentShippingAddressCheckbox, "[E2E_TC_003] Use Different Address for Delivery should remain unselected").not.toBeChecked();
                        await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_003] The Delivery Type stage should be displayed").toBeVisible();
                        await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_003] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_003] The Order Summary should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_003] The Order Summary should display quantity ${quantity.displayedText}`).toContainText(quantity.displayedText);
                        await expect(checkoutPage.summaryTotal, "[E2E_TC_003] The final payable amount should match the Shopping Cart total").toHaveText(expectedTotal);
                        await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_003] The Order Summary should display Credit Card as the payment type").toContainText(e2eCheckoutData.paymentType);
                        await expect(checkoutPage.summaryCreditCardSection, "[E2E_TC_003] The Order Summary should display the entered Cardholder's Name").toContainText(creditCard.cardholderName);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_003] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_003] The Order Summary should display the Invoice City").toContainText(invoiceAddress.city);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_003] The Order Summary should display the Invoice ZIP Code").toContainText(invoiceAddress.zipCode);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_003] The Order Summary should display the Invoice Country").toContainText(invoiceAddress.country);
                        await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_003] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_003] The Shipping Address should be shown as the Invoice Address").toContainText(e2eCheckoutData.sameAsInvoiceAddressText);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();
                        await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_003] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();
                        await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_003] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                        await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_003] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                        await expect(orderCompletedPage.confirmationEmailLink, "[E2E_TC_003] The confirmation email information should be displayed").toHaveText(e2eCheckoutData.orderCompletion.confirmationEmail);
                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                        expect(generatedOrderNumber, "[E2E_TC_003] A non-empty order number should be generated").not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();
                        await expect(homePage.welcomeHeading, "[E2E_TC_003] The application home page should be displayed after selecting Return to Shop").toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_003] The active Shopping Cart should be empty after the completed order").toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_004 - Verify shopper completes a purchase from Favorites using Credit Card",
            async ({
                homePage,
                productDetailsPage,
                productCatalogPage,
                catalogSearchPage,
                productListPage,
                productFiltersPage,
                productComparisonPage,
                shoppingCartPage,
                checkoutPage,
                orderCompletedPage,
                productWorkflowHelper,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
                checkoutWorkflowHelper,
            }) => {
                const productName = homePageData.products.favorite;
                const productStatus = addToCartData.products.favorite.status;

                await test.step(
                    "Select the available product from Favorites",
                    async () => {
                        await expect(homePage.favoritesHeading, "[E2E_TC_004] The Favorites section should be displayed").toBeVisible();
                        await expect(homePage.favoriteProductCard(productName), `[E2E_TC_004] ${productName} should be displayed in Favorites`).toBeVisible();
                        await expect(homePage.favoriteProductStatus(productName, productStatus), `[E2E_TC_004] ${productName} should be displayed as ${productStatus}`).toBeVisible();
                        await homePage.addFavoriteProductToCart(productName);
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(productName)), `[E2E_TC_004] A confirmation message should indicate that ${productName} was added to the Shopping Cart`).toBeVisible();
                    }
                );

                let expectedTotal = "";
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);

                await test.step(
                    "Open the Shopping Cart and review the selected product",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_004] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                        await expect(shoppingCartPage.cartProductName(productName), `[E2E_TC_004] ${productName} should be displayed in the Shopping Cart`).toBeVisible();
                        await expect(shoppingCartPage.cartProductQuantity(productName, quantity.displayedText), `[E2E_TC_004] ${productName} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(expectedTotal, "[E2E_TC_004] The Shopping Cart should display a non-empty total").not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(shoppingCartPage.proceedButton, "[E2E_TC_004] The Proceed button should be enabled").toBeEnabled();
                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();
                        await expect(checkoutPage.checkoutHeading, "[E2E_TC_004] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(checkoutPage.checkoutProductName(productName), `[E2E_TC_004] Checkout should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.checkoutProductQuantity(productName, quantity.displayedText), `[E2E_TC_004] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                        await expect(checkoutPage.checkoutTotal, "[E2E_TC_004] The Checkout total should match the Shopping Cart total").toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });
                        await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_004] The Invoice Address stage should be displayed after valid Credit Card details").toBeVisible();
                    }
                );

                await test.step(
                    "Complete the address and delivery stages",
                    async () => {
                        await checkoutWorkflowHelper.continueWithInvoiceAddressAsShipping(invoiceAddress);
                        await expect(checkoutPage.differentShippingAddressCheckbox, "[E2E_TC_004] Use Different Address for Delivery should remain unselected").not.toBeChecked();
                        await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_004] The Delivery Type stage should be displayed").toBeVisible();
                        await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_004] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_004] The Order Summary should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_004] The Order Summary should display quantity ${quantity.displayedText}`).toContainText(quantity.displayedText);
                        await expect(checkoutPage.summaryTotal, "[E2E_TC_004] The final payable amount should match the Shopping Cart total").toHaveText(expectedTotal);
                        await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_004] The Order Summary should display Credit Card as the payment type").toContainText(e2eCheckoutData.paymentType);
                        await expect(checkoutPage.summaryCreditCardSection, "[E2E_TC_004] The Order Summary should display the entered Cardholder's Name").toContainText(creditCard.cardholderName);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_004] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_004] The Order Summary should display the Invoice City").toContainText(invoiceAddress.city);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_004] The Order Summary should display the Invoice ZIP Code").toContainText(invoiceAddress.zipCode);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_004] The Order Summary should display the Invoice Country").toContainText(invoiceAddress.country);
                        await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_004] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_004] The Shipping Address should be shown as the Invoice Address").toContainText(e2eCheckoutData.sameAsInvoiceAddressText);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();
                        await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_004] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();
                        await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_004] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                        await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_004] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                        await expect(orderCompletedPage.confirmationEmailLink, "[E2E_TC_004] The confirmation email information should be displayed").toHaveText(e2eCheckoutData.orderCompletion.confirmationEmail);
                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                        expect(generatedOrderNumber, "[E2E_TC_004] A non-empty order number should be generated").not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();
                        await expect(homePage.welcomeHeading, "[E2E_TC_004] The application home page should be displayed after selecting Return to Shop").toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_004] The active Shopping Cart should be empty after the completed order").toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_005 - Verify shopper purchases a product found using a partial search term with Credit Card",
            async ({
                homePage,
                catalogSearchPage,
                productDetailsPage,
                shoppingCartPage,
                checkoutPage,
                checkoutWorkflowHelper,
                orderCompletedPage,
            }) => {
                const product =
                    productDetailsData
                        .flatScreenTvs
                        .primaryProduct;

                const quantity =
                    shoppingCartData.quantities.one;

                const creditCard =
                    e2eCheckoutData.creditCard;

                const invoiceAddress =
                    e2eCheckoutData.invoiceAddress;

                const expirationDate =
                    generateFutureExpirationDate(
                        creditCard.expirationYearsAhead
                    );

                let expectedTotal = "";

                await test.step(
                    "Search for a product using a partial search term",
                    async () => {
                        await catalogSearchPage
                            .enterSearchTerm(
                                catalogSearchData.partialTerm
                            );

                        await expect(
                            catalogSearchPage.searchField,
                            "[E2E_TC_005] The search field should display the entered partial search term"
                        ).toHaveValue(
                            catalogSearchData.partialTerm
                        );

                        await expect(
                            catalogSearchPage.searchResult(
                                product.name
                            ),
                            `[E2E_TC_005] ${product.name} should be displayed in the search results`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    `Open the Product Details view for ${product.name}`,
                    async () => {
                        await catalogSearchPage
                            .selectSearchResult(
                                product.name
                            );

                        await expect(
                            productDetailsPage.productName(
                                product.name
                            ),
                            `[E2E_TC_005] The Product Details view should display ${product.name}`
                        ).toBeVisible();

                        await expect(
                            productDetailsPage.productStatus(
                                product.name,
                                product.status
                            ),
                            `[E2E_TC_005] ${product.name} should be displayed as ${product.status}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    `Add ${product.name} to the Shopping Cart`,
                    async () => {
                        await productDetailsPage
                            .addProductToCart();

                        await expect(
                            shoppingCartPage
                                .addedToCartMessage(
                                    buildAddedToCartMessage(
                                        product.name
                                    )
                                ),
                            `[E2E_TC_005] A confirmation message should indicate that ${product.name} was added to the Shopping Cart`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and review the searched product",
                    async () => {
                        await shoppingCartPage
                            .openShoppingCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[E2E_TC_005] The Shopping Cart view should be displayed"
                        ).toHaveText(
                            shoppingCartData
                                .headings.shoppingCart
                        );

                        await expect(
                            shoppingCartPage.cartProductName(
                                product.name
                            ),
                            `[E2E_TC_005] ${product.name} should be displayed in the Shopping Cart`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage
                                .cartProductQuantity(
                                    product.name,
                                    quantity.displayedText
                                ),
                            `[E2E_TC_005] ${product.name} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        expectedTotal = (
                            await shoppingCartPage
                                .cartTotal
                                .innerText()
                        ).trim();

                        expect(
                            expectedTotal,
                            "[E2E_TC_005] The Shopping Cart should display a non-empty total"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(
                            shoppingCartPage.proceedButton,
                            "[E2E_TC_005] The Proceed button should be enabled"
                        ).toBeEnabled();

                        await shoppingCartPage
                            .selectProceed();

                        await checkoutPage
                            .waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutHeading,
                            "[E2E_TC_005] The Checkout view should be displayed"
                        ).toHaveText(
                            shoppingCartData
                                .headings.checkout
                        );
                    }
                );

                await test.step(
                    "Review the searched product at the Checkout Items stage",
                    async () => {
                        await expect(
                            checkoutPage.checkoutProductName(
                                product.name
                            ),
                            `[E2E_TC_005] The Checkout Items stage should display ${product.name}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage
                                .checkoutProductQuantity(
                                    product.name,
                                    quantity.displayedText
                                ),
                            `[E2E_TC_005] The Checkout Items stage should display ${product.name} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_005] The Checkout total should remain ${expectedTotal}`
                        ).toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card checkout details",
                    async () => {
                        await checkoutWorkflowHelper
                            .completeCreditCardDetails({
                                cardholderName:
                                    creditCard.cardholderName,

                                cardNumber:
                                    creditCard.cardNumber,

                                securityCode:
                                    creditCard.securityCode,

                                expirationDate,
                            });

                        await expect(
                            checkoutPage.invoiceAddressStep,
                            "[E2E_TC_005] The Invoice Address stage should be displayed after entering valid Credit Card details"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Enter the Invoice Address and use it as the Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper
                            .completeInvoiceAddress(
                                invoiceAddress
                            );

                        await expect(
                            checkoutPage.invoiceAddressInput,
                            "[E2E_TC_005] The Invoice Address field should display the entered address"
                        ).toHaveValue(
                            invoiceAddress.address
                        );

                        await expect(
                            checkoutPage.invoiceCityInput,
                            "[E2E_TC_005] The Invoice City field should display the entered city"
                        ).toHaveValue(
                            invoiceAddress.city
                        );

                        await expect(
                            checkoutPage
                                .invoiceZipCodeInput,
                            "[E2E_TC_005] The Invoice ZIP Code field should display the entered ZIP code"
                        ).toHaveValue(
                            invoiceAddress.zipCode
                        );

                        await expect(
                            checkoutPage
                                .invoiceCountryInput,
                            "[E2E_TC_005] The Invoice Country field should display the entered country"
                        ).toHaveValue(
                            invoiceAddress.country
                        );

                        await expect(
                            checkoutPage
                                .differentShippingAddressCheckbox,
                            "[E2E_TC_005] Use Different Address for Delivery should remain unselected"
                        ).not.toBeChecked();

                        await checkoutPage
                            .continueWithInvoiceAddressAsShippingAddress();

                        await expect(
                            checkoutPage.deliveryTypeStep,
                            "[E2E_TC_005] The Delivery Type stage should be displayed"
                        ).toBeVisible();

                        await expect(
                            checkoutPage
                                .defaultStandardDeliveryOption,
                            "[E2E_TC_005] Standard should be displayed as the default delivery type"
                        ).toHaveText(
                            e2eCheckoutData.deliveryType
                        );
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper
                            .openOrderSummary();

                        await expect(
                            checkoutPage.summaryProductRow(
                                product.name
                            ),
                            `[E2E_TC_005] The Order Summary should display ${product.name}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryProductRow(
                                product.name
                            ),
                            `[E2E_TC_005] The Order Summary should display ${product.name} with quantity ${quantity.displayedText}`
                        ).toContainText(
                            quantity.displayedText
                        );

                        await expect(
                            checkoutPage.summaryTotal,
                            `[E2E_TC_005] The final payable amount should remain ${expectedTotal}`
                        ).toHaveText(expectedTotal);

                        await expect(
                            checkoutPage
                                .summaryPaymentTypeSection,
                            "[E2E_TC_005] The Order Summary should display Credit Card as the payment type"
                        ).toContainText(
                            e2eCheckoutData.paymentType
                        );

                        await expect(
                            checkoutPage
                                .summaryCreditCardSection,
                            "[E2E_TC_005] The Order Summary should display the entered Cardholder's Name"
                        ).toContainText(
                            creditCard.cardholderName
                        );

                        await expect(
                            checkoutPage
                                .summaryInvoiceAddressSection,
                            "[E2E_TC_005] The Order Summary should display the Invoice Address"
                        ).toContainText(
                            invoiceAddress.address
                        );

                        await expect(
                            checkoutPage
                                .summaryDeliveryTypeSection,
                            "[E2E_TC_005] The Order Summary should display Standard delivery"
                        ).toContainText(
                            e2eCheckoutData.deliveryType
                        );

                        await expect(
                            checkoutPage
                                .summaryShippingAddressSection,
                            "[E2E_TC_005] The Shipping Address should be shown as the Invoice Address"
                        ).toContainText(
                            e2eCheckoutData
                                .sameAsInvoiceAddressText
                        );
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();

                        await expect(
                            checkoutPage
                                .orderConfirmationMessage,
                            "[E2E_TC_005] The order-submission confirmation message should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderSubmission
                                .confirmationMessage
                        );
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage
                            .confirmOrderSubmission();

                        await orderCompletedPage
                            .waitForOrderCompletedPage();

                        await expect(
                            orderCompletedPage
                                .orderCompletedText,
                            "[E2E_TC_005] The Order Completed page should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion
                                .completedText
                        );

                        await expect(
                            orderCompletedPage
                                .thankYouHeading,
                            "[E2E_TC_005] The order-completion thank-you message should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion
                                .thankYouMessage
                        );

                        const orderNumberDetails =
                            await orderCompletedPage
                                .orderNumberDetails
                                .innerText();

                        const generatedOrderNumber =
                            orderNumberDetails
                                .replace(
                                    e2eCheckoutData
                                        .orderCompletion
                                        .orderNumberLabel,
                                    ""
                                )
                                .trim();

                        expect(
                            generatedOrderNumber,
                            "[E2E_TC_005] A non-empty order number should be generated"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage
                            .returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_005] The application home page should be displayed after selecting Return to Shop"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage
                            .openShoppingCart();

                        await expect(
                            shoppingCartPage
                                .emptyCartMessage,
                            "[E2E_TC_005] The active Shopping Cart should be empty after the order is completed"
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_006 - Verify shopper compares two products and purchases the selected product using Credit Card",
            async ({
                homePage,
                productCatalogPage,
                productListPage,
                comparisonWorkflowHelper,
                productComparisonPage,
                shoppingCartPage,
                checkoutPage,
                checkoutWorkflowHelper,
                orderCompletedPage,
            }) => {
                const selectedProduct =
                    productComparisonData.products
                        .flatWatch;

                const comparedProduct =
                    productComparisonData.products
                        .flatWatchHd37;

                const quantity =
                    shoppingCartData.quantities.one;

                const creditCard =
                    e2eCheckoutData.creditCard;

                const invoiceAddress =
                    e2eCheckoutData.invoiceAddress;

                const expirationDate =
                    generateFutureExpirationDate(
                        creditCard.expirationYearsAhead
                    );

                let expectedTotal = "";

                await test.step(
                    "Open the Flat Screen TVs product list",
                    async () => {
                        await productCatalogPage
                            .selectCategory(
                                productComparisonData
                                    .categories.flatScreenTvs
                            );

                        await expect(
                            productCatalogPage.categoryHeading(
                                productComparisonData
                                    .categories.flatScreenTvs
                            ),
                            "[E2E_TC_006] The Flat Screen TVs product list should be displayed"
                        ).toBeVisible();

                        await expect(
                            productListPage.categoryProductList,
                            "[E2E_TC_006] The Flat Screen TVs category should display its products"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    `Review and compare ${selectedProduct.name}`,
                    async () => {
                        await expect(
                            productListPage.productName(
                                selectedProduct.name
                            ),
                            `[E2E_TC_006] ${selectedProduct.name} should be displayed in the category product list`
                        ).toBeVisible();

                        await expect(
                            productListPage.productStatus(
                                selectedProduct.name,
                                selectedProduct.status
                            ),
                            `[E2E_TC_006] ${selectedProduct.name} should be displayed as ${selectedProduct.status}`
                        ).toBeVisible();

                        await expect(
                            productListPage.compareAction(
                                selectedProduct.name
                            ),
                            `[E2E_TC_006] Compare should be available for ${selectedProduct.name}`
                        ).toBeVisible();

                        await comparisonWorkflowHelper
                            .addProductToComparison(
                                selectedProduct
                            );

                        await expect(
                            productComparisonPage.comparisonCard(
                                selectedProduct.name,
                                selectedProduct.code
                            ),
                            `[E2E_TC_006] ${selectedProduct.name} should be added to the Product Comparison view`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    `Review and compare ${comparedProduct.name}`,
                    async () => {
                        await expect(
                            productListPage.productName(
                                comparedProduct.name
                            ),
                            `[E2E_TC_006] ${comparedProduct.name} should be displayed in the category product list`
                        ).toBeVisible();

                        await expect(
                            productListPage.productStatus(
                                comparedProduct.name,
                                comparedProduct.status
                            ),
                            `[E2E_TC_006] ${comparedProduct.name} should be displayed as ${comparedProduct.status}`
                        ).toBeVisible();

                        await expect(
                            productListPage.compareAction(
                                comparedProduct.name
                            ),
                            `[E2E_TC_006] Compare should be available for ${comparedProduct.name}`
                        ).toBeVisible();

                        await comparisonWorkflowHelper
                            .addProductToComparison(
                                comparedProduct
                            );
                    }
                );

                await test.step(
                    "Review both products in the Product Comparison view",
                    async () => {
                        await expect(
                            productComparisonPage.comparisonCards,
                            "[E2E_TC_006] Two product-comparison cards should be displayed"
                        ).toHaveCount(
                            productComparisonData
                                .page.maximumComparisonCards
                        );

                        await expect(
                            productComparisonPage.comparisonCard(
                                selectedProduct.name,
                                selectedProduct.code
                            ),
                            `[E2E_TC_006] The comparison card for ${selectedProduct.name} should be displayed`
                        ).toBeVisible();

                        await expect(
                            productComparisonPage.comparisonCard(
                                comparedProduct.name,
                                comparedProduct.code
                            ),
                            `[E2E_TC_006] The comparison card for ${comparedProduct.name} should be displayed`
                        ).toBeVisible();

                        await expect(
                            productComparisonPage.productPrice(
                                selectedProduct.name,
                                selectedProduct.code
                            ),
                            `[E2E_TC_006] ${selectedProduct.name} should display its corresponding price`
                        ).toHaveText(
                            selectedProduct.price
                        );

                        await expect(
                            productComparisonPage.productStatus(
                                selectedProduct.name,
                                selectedProduct.code
                            ),
                            `[E2E_TC_006] ${selectedProduct.name} should display its corresponding availability`
                        ).toHaveText(
                            selectedProduct.status
                        );

                        await expect(
                            productComparisonPage.productPrice(
                                comparedProduct.name,
                                comparedProduct.code
                            ),
                            `[E2E_TC_006] ${comparedProduct.name} should display its corresponding price`
                        ).toHaveText(
                            comparedProduct.price
                        );

                        await expect(
                            productComparisonPage.productStatus(
                                comparedProduct.name,
                                comparedProduct.code
                            ),
                            `[E2E_TC_006] ${comparedProduct.name} should display its corresponding availability`
                        ).toHaveText(
                            comparedProduct.status
                        );

                        await expect(
                            productComparisonPage.addToCartButton(
                                selectedProduct.name,
                                selectedProduct.code
                            ),
                            `[E2E_TC_006] Add to Cart should be available for ${selectedProduct.name}`
                        ).toBeVisible();

                        await expect(
                            productComparisonPage.addToCartButton(
                                comparedProduct.name,
                                comparedProduct.code
                            ),
                            `[E2E_TC_006] Add to Cart should be available for ${comparedProduct.name}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    `Add only ${selectedProduct.name} to the Shopping Cart`,
                    async () => {
                        await productComparisonPage
                            .addComparedProductToCart(
                                selectedProduct.name,
                                selectedProduct.code
                            );

                        await expect(
                            shoppingCartPage.addedToCartMessage(
                                buildAddedToCartMessage(
                                    selectedProduct.name
                                )
                            ),
                            `[E2E_TC_006] A confirmation message should indicate that ${selectedProduct.name} was added to the Shopping Cart`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and review the selected product",
                    async () => {
                        await shoppingCartPage
                            .openShoppingCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[E2E_TC_006] The Shopping Cart view should be displayed"
                        ).toHaveText(
                            shoppingCartData
                                .headings.shoppingCart
                        );

                        await expect(
                            shoppingCartPage.cartProductName(
                                selectedProduct.name
                            ),
                            `[E2E_TC_006] The Shopping Cart should contain ${selectedProduct.name}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductRow(
                                comparedProduct.name
                            ),
                            `[E2E_TC_006] The Shopping Cart should not contain ${comparedProduct.name}`
                        ).toHaveCount(0);

                        await expect(
                            shoppingCartPage.cartProductQuantity(
                                selectedProduct.name,
                                quantity.displayedText
                            ),
                            `[E2E_TC_006] ${selectedProduct.name} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        expectedTotal = (
                            await shoppingCartPage
                                .cartTotal
                                .innerText()
                        ).trim();

                        expect(
                            expectedTotal,
                            "[E2E_TC_006] The Shopping Cart should display a non-empty total"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(
                            shoppingCartPage.proceedButton,
                            "[E2E_TC_006] The Proceed button should be enabled"
                        ).toBeEnabled();

                        await shoppingCartPage
                            .selectProceed();

                        await checkoutPage
                            .waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutHeading,
                            "[E2E_TC_006] The Checkout view should be displayed"
                        ).toHaveText(
                            shoppingCartData.headings
                                .checkout
                        );
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(
                            checkoutPage.checkoutProductName(
                                selectedProduct.name
                            ),
                            `[E2E_TC_006] The Checkout Items stage should display ${selectedProduct.name}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage
                                .checkoutProductQuantity(
                                    selectedProduct.name,
                                    quantity.displayedText
                                ),
                            `[E2E_TC_006] The Checkout Items stage should display ${selectedProduct.name} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_006] The Checkout total should be ${expectedTotal}`
                        ).toHaveText(
                            expectedTotal
                        );
                    }
                );

                await test.step(
                    "Complete the Credit Card checkout details",
                    async () => {
                        await checkoutWorkflowHelper
                            .completeCreditCardDetails({
                                cardholderName:
                                    creditCard.cardholderName,

                                cardNumber:
                                    creditCard.cardNumber,

                                securityCode:
                                    creditCard.securityCode,

                                expirationDate,
                            });

                        await expect(
                            checkoutPage.invoiceAddressStep,
                            "[E2E_TC_006] The Invoice Address stage should be displayed after entering valid Credit Card details"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Enter the Invoice Address and use it as the Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper
                            .completeInvoiceAddress(
                                invoiceAddress
                            );

                        await expect(
                            checkoutPage.invoiceAddressInput,
                            "[E2E_TC_006] The Invoice Address field should display the entered address"
                        ).toHaveValue(
                            invoiceAddress.address
                        );

                        await expect(
                            checkoutPage.invoiceCityInput,
                            "[E2E_TC_006] The Invoice City field should display the entered city"
                        ).toHaveValue(
                            invoiceAddress.city
                        );

                        await expect(
                            checkoutPage
                                .invoiceZipCodeInput,
                            "[E2E_TC_006] The Invoice ZIP Code field should display the entered ZIP code"
                        ).toHaveValue(
                            invoiceAddress.zipCode
                        );

                        await expect(
                            checkoutPage
                                .invoiceCountryInput,
                            "[E2E_TC_006] The Invoice Country field should display the entered country"
                        ).toHaveValue(
                            invoiceAddress.country
                        );

                        await expect(
                            checkoutPage
                                .differentShippingAddressCheckbox,
                            "[E2E_TC_006] Use Different Address for Delivery should remain unselected"
                        ).not.toBeChecked();

                        await checkoutPage
                            .continueWithInvoiceAddressAsShippingAddress();

                        await expect(
                            checkoutPage.deliveryTypeStep,
                            "[E2E_TC_006] The Delivery Type stage should be displayed without opening a separate Shipping Address stage"
                        ).toBeVisible();

                        await expect(
                            checkoutPage
                                .defaultStandardDeliveryOption,
                            "[E2E_TC_006] Standard should be displayed as the default delivery type"
                        ).toHaveText(
                            e2eCheckoutData.deliveryType
                        );
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper
                            .openOrderSummary();

                        await expect(
                            checkoutPage.summaryProductRow(
                                selectedProduct.name
                            ),
                            `[E2E_TC_006] The Order Summary should display ${selectedProduct.name}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryProductRow(
                                selectedProduct.name
                            ),
                            `[E2E_TC_006] The Order Summary should display ${selectedProduct.name} with quantity ${quantity.displayedText}`
                        ).toContainText(
                            quantity.displayedText
                        );

                        await expect(
                            checkoutPage.summaryTotal,
                            `[E2E_TC_006] The final payable amount should be ${expectedTotal}`
                        ).toHaveText(
                            expectedTotal
                        );

                        await expect(
                            checkoutPage
                                .summaryPaymentTypeSection,
                            "[E2E_TC_006] The Order Summary should display Credit Card as the payment type"
                        ).toContainText(
                            e2eCheckoutData.paymentType
                        );

                        await expect(
                            checkoutPage
                                .summaryCreditCardSection,
                            "[E2E_TC_006] The Order Summary should display the entered Cardholder's Name"
                        ).toContainText(
                            creditCard.cardholderName
                        );

                        await expect(
                            checkoutPage
                                .summaryInvoiceAddressSection,
                            "[E2E_TC_006] The Order Summary should display the Invoice Address"
                        ).toContainText(
                            invoiceAddress.address
                        );

                        await expect(
                            checkoutPage
                                .summaryInvoiceAddressSection,
                            "[E2E_TC_006] The Order Summary should display the Invoice City"
                        ).toContainText(
                            invoiceAddress.city
                        );

                        await expect(
                            checkoutPage
                                .summaryInvoiceAddressSection,
                            "[E2E_TC_006] The Order Summary should display the Invoice ZIP Code"
                        ).toContainText(
                            invoiceAddress.zipCode
                        );

                        await expect(
                            checkoutPage
                                .summaryInvoiceAddressSection,
                            "[E2E_TC_006] The Order Summary should display the Invoice Country"
                        ).toContainText(
                            invoiceAddress.country
                        );

                        await expect(
                            checkoutPage
                                .summaryDeliveryTypeSection,
                            "[E2E_TC_006] The Order Summary should display Standard delivery"
                        ).toContainText(
                            e2eCheckoutData.deliveryType
                        );

                        await expect(
                            checkoutPage
                                .summaryShippingAddressSection,
                            "[E2E_TC_006] The Shipping Address should be shown as the Invoice Address"
                        ).toContainText(
                            e2eCheckoutData
                                .sameAsInvoiceAddressText
                        );
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();

                        await expect(
                            checkoutPage
                                .orderConfirmationMessage,
                            "[E2E_TC_006] The order-submission confirmation message should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderSubmission
                                .confirmationMessage
                        );
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage
                            .confirmOrderSubmission();

                        await orderCompletedPage
                            .waitForOrderCompletedPage();

                        await expect(
                            orderCompletedPage
                                .orderCompletedText,
                            "[E2E_TC_006] The Order Completed page should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion
                                .completedText
                        );

                        await expect(
                            orderCompletedPage
                                .thankYouHeading,
                            "[E2E_TC_006] The order-completion thank-you message should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion
                                .thankYouMessage
                        );

                        await expect(
                            orderCompletedPage
                                .confirmationEmailLink,
                            "[E2E_TC_006] The confirmation email information should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion
                                .confirmationEmail
                        );

                        const orderNumberDetails =
                            await orderCompletedPage
                                .orderNumberDetails
                                .innerText();

                        const generatedOrderNumber =
                            orderNumberDetails
                                .replace(
                                    e2eCheckoutData
                                        .orderCompletion
                                        .orderNumberLabel,
                                    ""
                                )
                                .trim();

                        expect(
                            generatedOrderNumber,
                            "[E2E_TC_006] A non-empty order number should be generated"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage
                            .returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_006] The application home page should be displayed after selecting Return to Shop"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage
                            .openShoppingCart();

                        await expect(
                            shoppingCartPage
                                .emptyCartMessage,
                            "[E2E_TC_006] The active Shopping Cart should be empty after the order is completed"
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_007 - Verify shopper purchases an available filtered product using Credit Card",
            async ({
                homePage,
                productDetailsPage,
                productCatalogPage,
                catalogSearchPage,
                productListPage,
                productFiltersPage,
                productComparisonPage,
                shoppingCartPage,
                checkoutPage,
                orderCompletedPage,
                productWorkflowHelper,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
                checkoutWorkflowHelper,
            }) => {
                const product = shoppingCartData.products.portableDvdPlayer;
                const productName = product.name;

                await test.step(
                    "Filter the Accessories category and select the available product",
                    async () => {
                        await filterWorkflowHelper.openFiltersForCategory(shoppingCartData.categories.accessories);
                        await productFiltersPage.openFilterGroup(productFiltersData.groups.availability);
                        await productFiltersPage.selectFilterOption(productFiltersData.availability.available);
                        await productFiltersPage.applyFilters();
                        await expect(productListPage.productName(productName), `[E2E_TC_007] ${productName} should remain in the filtered product list`).toBeVisible();
                        await expect(productListPage.productStatus(productName, product.status), `[E2E_TC_007] ${productName} should be displayed as Available`).toBeVisible();
                        await productListPage.selectProduct(productName);
                        await productDetailsPage.addProductToCart();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(productName)), `[E2E_TC_007] A confirmation message should indicate that ${productName} was added to the Shopping Cart`).toBeVisible();
                    }
                );

                let expectedTotal = "";
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);

                await test.step(
                    "Open the Shopping Cart and review the selected product",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_007] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                        await expect(shoppingCartPage.cartProductName(productName), `[E2E_TC_007] ${productName} should be displayed in the Shopping Cart`).toBeVisible();
                        await expect(shoppingCartPage.cartProductQuantity(productName, quantity.displayedText), `[E2E_TC_007] ${productName} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(expectedTotal, "[E2E_TC_007] The Shopping Cart should display a non-empty total").not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(shoppingCartPage.proceedButton, "[E2E_TC_007] The Proceed button should be enabled").toBeEnabled();
                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();
                        await expect(checkoutPage.checkoutHeading, "[E2E_TC_007] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(checkoutPage.checkoutProductName(productName), `[E2E_TC_007] Checkout should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.checkoutProductQuantity(productName, quantity.displayedText), `[E2E_TC_007] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                        await expect(checkoutPage.checkoutTotal, "[E2E_TC_007] The Checkout total should match the Shopping Cart total").toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });
                        await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_007] The Invoice Address stage should be displayed after valid Credit Card details").toBeVisible();
                    }
                );

                await test.step(
                    "Complete the address and delivery stages",
                    async () => {
                        await checkoutWorkflowHelper.continueWithInvoiceAddressAsShipping(invoiceAddress);
                        await expect(checkoutPage.differentShippingAddressCheckbox, "[E2E_TC_007] Use Different Address for Delivery should remain unselected").not.toBeChecked();
                        await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_007] The Delivery Type stage should be displayed").toBeVisible();
                        await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_007] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_007] The Order Summary should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_007] The Order Summary should display quantity ${quantity.displayedText}`).toContainText(quantity.displayedText);
                        await expect(checkoutPage.summaryTotal, "[E2E_TC_007] The final payable amount should match the Shopping Cart total").toHaveText(expectedTotal);
                        await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_007] The Order Summary should display Credit Card as the payment type").toContainText(e2eCheckoutData.paymentType);
                        await expect(checkoutPage.summaryCreditCardSection, "[E2E_TC_007] The Order Summary should display the entered Cardholder's Name").toContainText(creditCard.cardholderName);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_007] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_007] The Order Summary should display the Invoice City").toContainText(invoiceAddress.city);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_007] The Order Summary should display the Invoice ZIP Code").toContainText(invoiceAddress.zipCode);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_007] The Order Summary should display the Invoice Country").toContainText(invoiceAddress.country);
                        await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_007] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_007] The Shipping Address should be shown as the Invoice Address").toContainText(e2eCheckoutData.sameAsInvoiceAddressText);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();
                        await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_007] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();
                        await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_007] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                        await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_007] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                        await expect(orderCompletedPage.confirmationEmailLink, "[E2E_TC_007] The confirmation email information should be displayed").toHaveText(e2eCheckoutData.orderCompletion.confirmationEmail);
                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                        expect(generatedOrderNumber, "[E2E_TC_007] A non-empty order number should be generated").not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();
                        await expect(homePage.welcomeHeading, "[E2E_TC_007] The application home page should be displayed after selecting Return to Shop").toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_007] The active Shopping Cart should be empty after the completed order").toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_008 - Verify shopper purchases an available product matching Availability, Price, and Supplier filters using Credit Card",
            async ({
                homePage,
                filterWorkflowHelper,
                productFiltersPage,
                productListPage,
                productDetailsPage,
                shoppingCartPage,
                checkoutPage,
                checkoutWorkflowHelper,
                orderCompletedPage,
            }) => {
                const product =
                    shoppingCartData.products
                        .portableDvdPlayer;

                const quantity =
                    shoppingCartData.quantities.one.displayedText;

                const creditCard =
                    e2eCheckoutData.creditCard;

                const expirationDate =
                    generateFutureExpirationDate(
                        creditCard.expirationYearsAhead
                    );

                let expectedTotal = "";

                await test.step(
                    "Open the Accessories product filter panel",
                    async () => {
                        await filterWorkflowHelper
                            .openFiltersForCategory(
                                productFiltersData.categories
                                    .accessories
                            );

                        await expect(
                            productFiltersPage.filterDialog,
                            "[E2E_TC_008] The product filter panel should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Select the Available condition",
                    async () => {
                        await productFiltersPage
                            .openFilterGroup(
                                productFiltersData.groups
                                    .availability
                            );

                        await productFiltersPage
                            .selectFilterOption(
                                productFiltersData.availability
                                    .available
                            );

                        await expect(
                            productFiltersPage
                                .filterOptionCheckbox(
                                    productFiltersData
                                        .availability.available
                                ),
                            "[E2E_TC_008] Available should be selected"
                        ).toHaveAttribute(
                            "aria-checked",
                            "true"
                        );

                        await productFiltersPage
                            .returnToMainFilterPanel();
                    }
                );

                await test.step(
                    "Set the maximum Price to 2050",
                    async () => {
                        await productFiltersPage
                            .openFilterGroup(
                                productFiltersData.groups.price
                            );

                        await productFiltersPage
                            .setMaximumPrice(
                                productFiltersData.price
                                    .selectedMaximum
                            );

                        await productFiltersPage
                            .hoverMaximumPriceHandle();

                        await expect(
                            productFiltersPage
                                .maximumPriceHandle,
                            `[E2E_TC_008] The maximum Price tooltip should display ${productFiltersData.price.selectedMaximum}`
                        ).toHaveAttribute(
                            "title",
                            String(
                                productFiltersData.price
                                    .selectedMaximum
                            )
                        );

                        await productFiltersPage
                            .returnToMainFilterPanel();
                    }
                );

                await test.step(
                    "Select Titanium and apply all filters",
                    async () => {
                        await productFiltersPage
                            .openFilterGroup(
                                productFiltersData.groups
                                    .supplier
                            );

                        await productFiltersPage
                            .selectFilterOption(
                                productFiltersData.suppliers
                                    .titanium
                            );

                        await expect(
                            productFiltersPage
                                .filterOptionCheckbox(
                                    productFiltersData.suppliers
                                        .titanium
                                ),
                            "[E2E_TC_008] Titanium should be selected"
                        ).toHaveAttribute(
                            "aria-checked",
                            "true"
                        );

                        await productFiltersPage
                            .applyFilters();
                    }
                );

                await test.step(
                    "Review the active filter indication",
                    async () => {
                        await expect(
                            productFiltersPage
                                .activeFilterHeading,
                            "[E2E_TC_008] Availability, Price, and Supplier should be displayed as active filters"
                        ).toHaveText(
                            productFiltersData
                                .activeFilterHeadings
                                .allFilters
                        );
                    }
                );

                await test.step(
                    "Verify every displayed product matches all applied conditions",
                    async () => {
                        const displayedNames =
                            await productListPage
                                .getDisplayedProductNames();

                        const displayedStatuses =
                            await productListPage
                                .getDisplayedProductStatuses();

                        const displayedPrices =
                            await productListPage
                                .getDisplayedProductPrices();

                        const displayedSuppliers =
                            await productListPage
                                .getDisplayedProductSuppliers();

                        expect(
                            displayedNames.length,
                            "[E2E_TC_008] At least one product should match the applied filters"
                        ).toBeGreaterThan(0);

                        expect(
                            displayedStatuses.every(
                                (status) =>
                                    status ===
                                    productFiltersData
                                        .availability.available
                            ),
                            `[E2E_TC_008] Every displayed product should be ${productFiltersData.availability.available}`
                        ).toBe(true);

                        const numericPrices =
                            displayedPrices.map(
                                convertDisplayedPriceToNumber
                            );

                        expect(
                            numericPrices.every(
                                (price) =>
                                    price >=
                                    productFiltersData.price
                                        .minimum &&
                                    price <=
                                    productFiltersData.price
                                        .selectedMaximum
                            ),
                            `[E2E_TC_008] Every displayed product price should be between ${productFiltersData.price.minimum} and ${productFiltersData.price.selectedMaximum}`
                        ).toBe(true);

                        expect(
                            displayedSuppliers.every(
                                (supplier) =>
                                    supplier ===
                                    productFiltersData
                                        .suppliers.titanium
                            ),
                            `[E2E_TC_008] Every displayed product should be supplied by ${productFiltersData.suppliers.titanium}`
                        ).toBe(true);

                        expect(
                            displayedNames,
                            `[E2E_TC_008] The filtered product list should contain ${product.name}`
                        ).toContain(product.name);
                    }
                );

                await test.step(
                    `Open the Product Details view for ${product.name}`,
                    async () => {
                        await productListPage
                            .selectProduct(product.name);

                        await expect(
                            productDetailsPage.productName(
                                product.name
                            ),
                            `[E2E_TC_008] The Product Details view should display ${product.name}`
                        ).toBeVisible();

                        await expect(
                            productDetailsPage.productStatus(
                                product.name,
                                product.status
                            ),
                            `[E2E_TC_008] ${product.name} should be displayed as ${product.status}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    `Add ${product.name} to the Shopping Cart`,
                    async () => {
                        await productDetailsPage
                            .addProductToCart();

                        await expect(
                            shoppingCartPage
                                .addedToCartMessage(
                                    buildAddedToCartMessage(
                                        product.name
                                    )
                                ),
                            `[E2E_TC_008] A confirmation message should indicate that ${product.name} was added`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and review the product",
                    async () => {
                        await shoppingCartPage
                            .openShoppingCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[E2E_TC_008] The Shopping Cart view should be displayed"
                        ).toHaveText(
                            shoppingCartData.headings
                                .shoppingCart
                        );

                        await expect(
                            shoppingCartPage.cartProductName(
                                product.name
                            ),
                            `[E2E_TC_008] The Shopping Cart should contain ${product.name}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage
                                .cartProductQuantity(
                                    product.name,
                                    quantity
                                ),
                            `[E2E_TC_008] ${product.name} should be displayed with quantity ${quantity}`
                        ).toBeVisible();

                        expectedTotal = (
                            await shoppingCartPage
                                .cartTotal
                                .innerText()
                        ).trim();

                        expect(
                            expectedTotal,
                            "[E2E_TC_008] The Shopping Cart should display a non-empty total"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await shoppingCartPage
                            .selectProceed();

                        await checkoutPage
                            .waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutHeading,
                            "[E2E_TC_008] The Checkout view should be displayed"
                        ).toHaveText(
                            shoppingCartData.headings.checkout
                        );
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(
                            checkoutPage.checkoutProductName(
                                product.name
                            ),
                            `[E2E_TC_008] Checkout should display ${product.name}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage
                                .checkoutProductQuantity(
                                    product.name,
                                    quantity
                                ),
                            `[E2E_TC_008] Checkout should display ${product.name} with quantity ${quantity}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_008] Checkout should display the cart total ${expectedTotal}`
                        ).toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper
                            .completeCreditCardDetails({
                                cardholderName:
                                    creditCard.cardholderName,

                                cardNumber:
                                    creditCard.cardNumber,

                                securityCode:
                                    creditCard.securityCode,

                                expirationDate,
                            });

                        await expect(
                            checkoutPage.invoiceAddressStep,
                            "[E2E_TC_008] The Invoice Address stage should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Use the Invoice Address as the Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper
                            .continueWithInvoiceAddressAsShipping(
                                e2eCheckoutData
                                    .invoiceAddress
                            );

                        await expect(
                            checkoutPage.deliveryTypeStep,
                            "[E2E_TC_008] The Delivery Type stage should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Review the default Standard delivery selection",
                    async () => {
                        await expect(
                            checkoutPage
                                .defaultStandardDeliveryOption,
                            "[E2E_TC_008] Standard delivery should be selected by default"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper
                            .openOrderSummary();

                        await expect(
                            checkoutPage.checkoutSummary,
                            "[E2E_TC_008] The Order Summary should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Submit and confirm the order",
                    async () => {
                        await checkoutPage.submitOrder();

                        await checkoutPage
                            .confirmOrderSubmission();

                        await orderCompletedPage
                            .waitForOrderCompletedPage();
                    }
                );

                await test.step(
                    "Review the Order Completed page",
                    async () => {
                        await expect(
                            orderCompletedPage
                                .orderCompletedText,
                            "[E2E_TC_008] The Order Completed message should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion.completedText
                        );

                        await expect(
                            orderCompletedPage
                                .thankYouHeading,
                            "[E2E_TC_008] The order-completion page should display the thank-you message"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion
                                .thankYouMessage
                        );

                        await expect(
                            orderCompletedPage
                                .orderNumberDetails,
                            "[E2E_TC_008] A non-empty order number should be generated"
                        ).toHaveText(
                            /Your order number:\s*\d+/
                        );

                        await expect(
                            orderCompletedPage
                                .confirmationEmailLink,
                            "[E2E_TC_008] The confirmation email information should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion
                                .confirmationEmail
                        );

                        await expect(
                            orderCompletedPage
                                .returnToShopButton,
                            "[E2E_TC_008] The Return to Shop button should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage
                            .returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_008] The application home page should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the Shopping Cart is empty after completing the order",
                    async () => {
                        await shoppingCartPage
                            .openShoppingCart();

                        await expect(
                            shoppingCartPage.emptyCartMessage,
                            "[E2E_TC_008] The Shopping Cart should be empty after the completed order"
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_009 - Verify shopper completes a normal purchase using Credit Card and a separate Shipping Address",
            async ({
                homePage,
                productWorkflowHelper,
                productDetailsPage,
                shoppingCartPage,
                checkoutPage,
                orderCompletedPage,
            }) => {
                const product =
                    shoppingCartData.products
                        .flatWatchHD41;

                const quantity =
                    shoppingCartData.quantities
                        .one;

                const expectedTotal =
                    shoppingCartData.totals
                        .oneFlatWatchHD41;

                const creditCard =
                    e2eCheckoutData.creditCard;

                const invoiceAddress =
                    e2eCheckoutData
                        .invoiceAddress;

                const shippingAddress =
                    e2eCheckoutData
                        .shippingAddress;

                const expirationDate =
                    generateFutureExpirationDate(
                        creditCard
                            .expirationYearsAhead
                    );

                await test.step(
                    `Open the Flat Screen TVs category and select ${product.name}`,
                    async () => {
                        await productWorkflowHelper
                            .openProductFromCategory(
                                shoppingCartData
                                    .categories
                                    .flatScreenTvs,
                                product.name
                            );

                        await expect(
                            productDetailsPage
                                .productName(
                                    product.name
                                ),
                            `[E2E_TC_009] The Product Details view should display ${product.name}`
                        ).toBeVisible();

                        await expect(
                            productDetailsPage
                                .productStatus(
                                    product.name,
                                    product.status
                                ),
                            `[E2E_TC_009] ${product.name} should be displayed as ${product.status}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    `Add ${product.name} to the Shopping Cart`,
                    async () => {
                        await productDetailsPage
                            .addProductToCart();

                        await expect(
                            shoppingCartPage
                                .addedToCartMessage(
                                    buildAddedToCartMessage(
                                        product.name
                                    )
                                ),
                            `[E2E_TC_009] A confirmation message should indicate that ${product.name} was added to the Shopping Cart`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and review the active cart item",
                    async () => {
                        await shoppingCartPage
                            .openShoppingCart();

                        await expect(
                            shoppingCartPage
                                .cartPageHeading,
                            "[E2E_TC_009] The Shopping Cart view should be displayed"
                        ).toHaveText(
                            shoppingCartData
                                .headings.shoppingCart
                        );

                        await expect(
                            shoppingCartPage
                                .cartProductName(
                                    product.name
                                ),
                            `[E2E_TC_009] ${product.name} should be displayed in the Shopping Cart`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage
                                .cartProductQuantity(
                                    product.name,
                                    quantity
                                        .displayedText
                                ),
                            `[E2E_TC_009] ${product.name} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage
                                .cartTotal,
                            `[E2E_TC_009] The Shopping Cart total should be ${expectedTotal.displayedText}`
                        ).toHaveText(
                            expectedTotal
                                .displayedText
                        );
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(
                            shoppingCartPage
                                .proceedButton,
                            "[E2E_TC_009] The Proceed button should be enabled"
                        ).toBeEnabled();

                        await shoppingCartPage
                            .selectProceed();

                        await checkoutPage
                            .waitForCheckoutView();

                        await expect(
                            checkoutPage
                                .checkoutHeading,
                            "[E2E_TC_009] The Checkout view should be displayed"
                        ).toHaveText(
                            shoppingCartData
                                .headings.checkout
                        );
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(
                            checkoutPage
                                .checkoutProductName(
                                    product.name
                                ),
                            `[E2E_TC_009] The Checkout Items stage should display ${product.name}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage
                                .checkoutProductQuantity(
                                    product.name,
                                    quantity
                                        .displayedText
                                ),
                            `[E2E_TC_009] The Checkout Items stage should display ${product.name} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage
                                .checkoutTotal,
                            `[E2E_TC_009] The Checkout total should be ${expectedTotal.displayedText}`
                        ).toHaveText(
                            expectedTotal
                                .displayedText
                        );
                    }
                );

                await test.step(
                    "Continue to the Payment Type stage",
                    async () => {
                        await checkoutPage
                            .continueFromItems();

                        await expect(
                            checkoutPage
                                .paymentTypeStep,
                            "[E2E_TC_009] The Payment Type stage should be displayed"
                        ).toBeVisible();

                        await expect(
                            checkoutPage
                                .defaultCreditCardOption,
                            "[E2E_TC_009] Credit Card should be displayed as the default payment type"
                        ).toHaveText(
                            e2eCheckoutData
                                .paymentType
                        );
                    }
                );

                await test.step(
                    "Continue to the Credit Card Details stage",
                    async () => {
                        await checkoutPage
                            .continueFromPaymentType();

                        await expect(
                            checkoutPage
                                .creditCardDetailsStep,
                            "[E2E_TC_009] The Credit Card Details stage should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Enter valid Credit Card details",
                    async () => {
                        await checkoutPage
                            .fillCreditCardDetails(
                                creditCard
                                    .cardholderName,
                                creditCard
                                    .cardNumber,
                                creditCard
                                    .securityCode,
                                expirationDate
                            );

                        await expect(
                            checkoutPage
                                .cardholderNameInput,
                            "[E2E_TC_009] The Cardholder's Name field should display the entered value"
                        ).toHaveValue(
                            creditCard
                                .cardholderName
                        );

                        await expect(
                            checkoutPage
                                .cardNumberInput,
                            "[E2E_TC_009] The Card Number field should display the entered value"
                        ).toHaveValue(
                            creditCard
                                .cardNumber
                        );

                        await expect(
                            checkoutPage
                                .securityCodeInput,
                            "[E2E_TC_009] The Security Code field should display the entered value"
                        ).toHaveValue(
                            creditCard
                                .securityCode
                        );

                        await expect(
                            checkoutPage
                                .expirationDateInput,
                            "[E2E_TC_009] The Expiration Date field should display a supported future date"
                        ).toHaveValue(
                            expirationDate
                        );
                    }
                );

                await test.step(
                    "Continue to the Invoice Address stage",
                    async () => {
                        await checkoutPage
                            .continueFromCreditCardDetails();

                        await expect(
                            checkoutPage
                                .invoiceAddressStep,
                            "[E2E_TC_009] The Invoice Address stage should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Enter the Invoice Address and select a different Shipping Address",
                    async () => {
                        await checkoutPage
                            .fillInvoiceAddress(
                                invoiceAddress.address,
                                invoiceAddress.city,
                                invoiceAddress.zipCode,
                                invoiceAddress.country
                            );

                        await checkoutPage
                            .selectDifferentShippingAddress();

                        await expect(
                            checkoutPage
                                .invoiceAddressInput,
                            "[E2E_TC_009] The Invoice Address field should display the entered address"
                        ).toHaveValue(
                            invoiceAddress.address
                        );

                        await expect(
                            checkoutPage
                                .invoiceCityInput,
                            "[E2E_TC_009] The Invoice City field should display the entered city"
                        ).toHaveValue(
                            invoiceAddress.city
                        );

                        await expect(
                            checkoutPage
                                .invoiceZipCodeInput,
                            "[E2E_TC_009] The Invoice ZIP Code field should display the entered ZIP code"
                        ).toHaveValue(
                            invoiceAddress.zipCode
                        );

                        await expect(
                            checkoutPage
                                .invoiceCountryInput,
                            "[E2E_TC_009] The Invoice Country field should display the entered country"
                        ).toHaveValue(
                            invoiceAddress.country
                        );

                        await expect(
                            checkoutPage
                                .differentShippingAddressCheckbox,
                            "[E2E_TC_009] Use Different Address for Delivery should be selected"
                        ).toBeChecked();
                    }
                );

                await test.step(
                    "Continue to the Shipping Address stage",
                    async () => {
                        await checkoutPage
                            .continueFromInvoiceAddress();

                        await expect(
                            checkoutPage
                                .shippingAddressStep,
                            "[E2E_TC_009] The Shipping Address stage should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Enter the separate Shipping Address",
                    async () => {
                        await checkoutPage
                            .fillShippingAddress(
                                shippingAddress.address,
                                shippingAddress.city,
                                shippingAddress.zipCode,
                                shippingAddress.country
                            );

                        await expect(
                            checkoutPage
                                .shippingAddressInput,
                            "[E2E_TC_009] The Shipping Address field should display the entered address"
                        ).toHaveValue(
                            shippingAddress.address
                        );

                        await expect(
                            checkoutPage
                                .shippingCityInput,
                            "[E2E_TC_009] The Shipping City field should display the entered city"
                        ).toHaveValue(
                            shippingAddress.city
                        );

                        await expect(
                            checkoutPage
                                .shippingZipCodeInput,
                            "[E2E_TC_009] The Shipping ZIP Code field should display the entered ZIP code"
                        ).toHaveValue(
                            shippingAddress.zipCode
                        );

                        await expect(
                            checkoutPage
                                .shippingCountryInput,
                            "[E2E_TC_009] The Shipping Country field should display the entered country"
                        ).toHaveValue(
                            shippingAddress.country
                        );
                    }
                );

                await test.step(
                    "Continue to the Delivery Type stage",
                    async () => {
                        await checkoutPage
                            .continueFromShippingAddress();

                        await expect(
                            checkoutPage
                                .deliveryTypeStep,
                            "[E2E_TC_009] The Delivery Type stage should be displayed"
                        ).toBeVisible();

                        await expect(
                            checkoutPage
                                .defaultStandardDeliveryOption,
                            "[E2E_TC_009] Standard should be displayed as the default delivery type"
                        ).toHaveText(
                            e2eCheckoutData
                                .deliveryType
                        );
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutPage
                            .openOrderSummary();

                        await expect(
                            checkoutPage
                                .summaryProductRow(
                                    product.name
                                ),
                            `[E2E_TC_009] The Order Summary should display ${product.name}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage
                                .summaryProductRow(
                                    product.name
                                ),
                            `[E2E_TC_009] The Order Summary should display ${product.name} with quantity ${quantity.displayedText}`
                        ).toContainText(
                            quantity.displayedText
                        );

                        await expect(
                            checkoutPage
                                .summaryTotal,
                            `[E2E_TC_009] The final payable amount should be ${expectedTotal.displayedText}`
                        ).toHaveText(
                            expectedTotal
                                .displayedText
                        );

                        await expect(
                            checkoutPage
                                .summaryPaymentTypeSection,
                            "[E2E_TC_009] The Order Summary should display Credit Card as the payment type"
                        ).toContainText(
                            e2eCheckoutData
                                .paymentType
                        );

                        await expect(
                            checkoutPage
                                .summaryCreditCardSection,
                            "[E2E_TC_009] The Order Summary should display the entered Cardholder's Name"
                        ).toContainText(
                            creditCard
                                .cardholderName
                        );

                        await expect(
                            checkoutPage
                                .summaryInvoiceAddressSection,
                            "[E2E_TC_009] The Order Summary should display the Invoice Address"
                        ).toContainText(
                            invoiceAddress.address
                        );

                        await expect(
                            checkoutPage
                                .summaryInvoiceAddressSection,
                            "[E2E_TC_009] The Order Summary should display the Invoice City"
                        ).toContainText(
                            invoiceAddress.city
                        );

                        await expect(
                            checkoutPage
                                .summaryInvoiceAddressSection,
                            "[E2E_TC_009] The Order Summary should display the Invoice ZIP Code"
                        ).toContainText(
                            invoiceAddress.zipCode
                        );

                        await expect(
                            checkoutPage
                                .summaryInvoiceAddressSection,
                            "[E2E_TC_009] The Order Summary should display the Invoice Country"
                        ).toContainText(
                            invoiceAddress.country
                        );

                        await expect(
                            checkoutPage
                                .summaryDeliveryTypeSection,
                            "[E2E_TC_009] The Order Summary should display Standard delivery"
                        ).toContainText(
                            e2eCheckoutData
                                .deliveryType
                        );

                        await expect(
                            checkoutPage
                                .summaryShippingAddressSection,
                            "[E2E_TC_009] The Order Summary should display the separate Shipping Address"
                        ).toContainText(
                            shippingAddress.address
                        );

                        await expect(
                            checkoutPage
                                .summaryShippingAddressSection,
                            "[E2E_TC_009] The Order Summary should display the Shipping City"
                        ).toContainText(
                            shippingAddress.city
                        );

                        await expect(
                            checkoutPage
                                .summaryShippingAddressSection,
                            "[E2E_TC_009] The Order Summary should display the Shipping ZIP Code"
                        ).toContainText(
                            shippingAddress.zipCode
                        );

                        await expect(
                            checkoutPage
                                .summaryShippingAddressSection,
                            "[E2E_TC_009] The Order Summary should display the Shipping Country"
                        ).toContainText(
                            shippingAddress.country
                        );
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage
                            .submitOrder();

                        await expect(
                            checkoutPage
                                .orderConfirmationMessage,
                            "[E2E_TC_009] The order-submission confirmation message should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderSubmission
                                .confirmationMessage
                        );
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage
                            .confirmOrderSubmission();

                        await orderCompletedPage
                            .waitForOrderCompletedPage();

                        await expect(
                            orderCompletedPage
                                .orderCompletedText,
                            "[E2E_TC_009] The Order Completed page should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion
                                .completedText
                        );

                        await expect(
                            orderCompletedPage
                                .thankYouHeading,
                            "[E2E_TC_009] The order-completion thank-you message should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion
                                .thankYouMessage
                        );

                        await expect(
                            orderCompletedPage
                                .confirmationEmailLink,
                            "[E2E_TC_009] The confirmation email information should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion
                                .confirmationEmail
                        );

                        const orderNumberDetails =
                            await orderCompletedPage
                                .orderNumberDetails
                                .innerText();

                        const generatedOrderNumber =
                            orderNumberDetails
                                .replace(
                                    e2eCheckoutData
                                        .orderCompletion
                                        .orderNumberLabel,
                                    ""
                                )
                                .trim();

                        expect(
                            generatedOrderNumber,
                            "[E2E_TC_009] A non-empty order number should be generated"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage
                            .returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_009] The application home page should be displayed after selecting Return to Shop"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage
                            .openShoppingCart();

                        await expect(
                            shoppingCartPage
                                .emptyCartMessage,
                            "[E2E_TC_009] The active Shopping Cart should be empty after the order is completed"
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_010 - Verify shopper completes a purchase from Promoted Items using Credit Card and a separate Shipping Address",
            async ({
                homePage,
                productDetailsPage,
                productCatalogPage,
                catalogSearchPage,
                productListPage,
                productFiltersPage,
                productComparisonPage,
                shoppingCartPage,
                checkoutPage,
                orderCompletedPage,
                productWorkflowHelper,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
                checkoutWorkflowHelper,
            }) => {
                let productName = "";

                await test.step(
                    "Select an available product from Promoted Items",
                    async () => {
                        await expect(homePage.promotedItemsHeading, "[E2E_TC_010] The Promoted Items section should be displayed").toBeVisible();
                        await expect(homePage.firstAvailablePromotedProductCard(), "[E2E_TC_010] At least one Available promoted product should be displayed").toBeVisible();
                        productName = await homePage.addFirstAvailablePromotedProductToCart();
                        expect(productName, "[E2E_TC_010] The selected promoted product name should be captured").not.toBe("");
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(productName)), `[E2E_TC_010] A confirmation message should indicate that ${productName} was added to the Shopping Cart`).toBeVisible();
                    }
                );

                let expectedTotal = "";
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);

                await test.step(
                    "Open the Shopping Cart and review the selected product",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_010] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                        await expect(shoppingCartPage.cartProductName(productName), `[E2E_TC_010] ${productName} should be displayed in the Shopping Cart`).toBeVisible();
                        await expect(shoppingCartPage.cartProductQuantity(productName, quantity.displayedText), `[E2E_TC_010] ${productName} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(expectedTotal, "[E2E_TC_010] The Shopping Cart should display a non-empty total").not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(shoppingCartPage.proceedButton, "[E2E_TC_010] The Proceed button should be enabled").toBeEnabled();
                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();
                        await expect(checkoutPage.checkoutHeading, "[E2E_TC_010] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(checkoutPage.checkoutProductName(productName), `[E2E_TC_010] Checkout should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.checkoutProductQuantity(productName, quantity.displayedText), `[E2E_TC_010] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                        await expect(checkoutPage.checkoutTotal, "[E2E_TC_010] The Checkout total should match the Shopping Cart total").toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });
                        await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_010] The Invoice Address stage should be displayed after valid Credit Card details").toBeVisible();
                    }
                );

                await test.step(
                    "Complete the address and delivery stages",
                    async () => {
                        await checkoutWorkflowHelper.continueWithSeparateShippingAddress(invoiceAddress, shippingAddress);
                        await expect(checkoutPage.shippingAddressInput, "[E2E_TC_010] The Shipping Address field should display the entered address").toHaveValue(shippingAddress.address);
                        await expect(checkoutPage.shippingCityInput, "[E2E_TC_010] The Shipping City field should display the entered city").toHaveValue(shippingAddress.city);
                        await expect(checkoutPage.shippingZipCodeInput, "[E2E_TC_010] The Shipping ZIP Code field should display the entered ZIP code").toHaveValue(shippingAddress.zipCode);
                        await expect(checkoutPage.shippingCountryInput, "[E2E_TC_010] The Shipping Country field should display the entered country").toHaveValue(shippingAddress.country);
                        await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_010] The Delivery Type stage should be displayed").toBeVisible();
                        await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_010] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_010] The Order Summary should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_010] The Order Summary should display quantity ${quantity.displayedText}`).toContainText(quantity.displayedText);
                        await expect(checkoutPage.summaryTotal, "[E2E_TC_010] The final payable amount should match the Shopping Cart total").toHaveText(expectedTotal);
                        await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_010] The Order Summary should display Credit Card as the payment type").toContainText(e2eCheckoutData.paymentType);
                        await expect(checkoutPage.summaryCreditCardSection, "[E2E_TC_010] The Order Summary should display the entered Cardholder's Name").toContainText(creditCard.cardholderName);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_010] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_010] The Order Summary should display the Invoice City").toContainText(invoiceAddress.city);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_010] The Order Summary should display the Invoice ZIP Code").toContainText(invoiceAddress.zipCode);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_010] The Order Summary should display the Invoice Country").toContainText(invoiceAddress.country);
                        await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_010] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_010] The Order Summary should display the separate Shipping Address").toContainText(shippingAddress.address);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_010] The Order Summary should display the Shipping City").toContainText(shippingAddress.city);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_010] The Order Summary should display the Shipping ZIP Code").toContainText(shippingAddress.zipCode);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_010] The Order Summary should display the Shipping Country").toContainText(shippingAddress.country);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();
                        await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_010] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();
                        await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_010] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                        await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_010] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                        await expect(orderCompletedPage.confirmationEmailLink, "[E2E_TC_010] The confirmation email information should be displayed").toHaveText(e2eCheckoutData.orderCompletion.confirmationEmail);
                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                        expect(generatedOrderNumber, "[E2E_TC_010] A non-empty order number should be generated").not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();
                        await expect(homePage.welcomeHeading, "[E2E_TC_010] The application home page should be displayed after selecting Return to Shop").toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_010] The active Shopping Cart should be empty after the completed order").toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_011 - Verify shopper completes a purchase from Recently Viewed Items using Credit Card and a separate Shipping Address",
            async ({
                homePage,
                productDetailsPage,
                productCatalogPage,
                catalogSearchPage,
                productListPage,
                productFiltersPage,
                productComparisonPage,
                shoppingCartPage,
                checkoutPage,
                orderCompletedPage,
                productWorkflowHelper,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
                checkoutWorkflowHelper,
            }) => {
                const productName = homePageData.products.recentlyViewed;
                const productStatus = addToCartData.products.recentlyViewed.status;

                await test.step(
                    "Select the available product from Recently Viewed Items",
                    async () => {
                        await expect(homePage.recentlyViewedItemsHeading, "[E2E_TC_011] The Recently Viewed Items section should be displayed").toBeVisible();
                        await expect(homePage.recentlyViewedProductCard(productName), `[E2E_TC_011] ${productName} should be displayed in Recently Viewed Items`).toBeVisible();
                        await expect(homePage.recentlyViewedProductStatus(productName, productStatus), `[E2E_TC_011] ${productName} should be displayed as ${productStatus}`).toBeVisible();
                        await homePage.addRecentlyViewedProductToCart(productName);
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(productName)), `[E2E_TC_011] A confirmation message should indicate that ${productName} was added to the Shopping Cart`).toBeVisible();
                    }
                );

                let expectedTotal = "";
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);

                await test.step(
                    "Open the Shopping Cart and review the selected product",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_011] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                        await expect(shoppingCartPage.cartProductName(productName), `[E2E_TC_011] ${productName} should be displayed in the Shopping Cart`).toBeVisible();
                        await expect(shoppingCartPage.cartProductQuantity(productName, quantity.displayedText), `[E2E_TC_011] ${productName} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(expectedTotal, "[E2E_TC_011] The Shopping Cart should display a non-empty total").not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(shoppingCartPage.proceedButton, "[E2E_TC_011] The Proceed button should be enabled").toBeEnabled();
                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();
                        await expect(checkoutPage.checkoutHeading, "[E2E_TC_011] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(checkoutPage.checkoutProductName(productName), `[E2E_TC_011] Checkout should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.checkoutProductQuantity(productName, quantity.displayedText), `[E2E_TC_011] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                        await expect(checkoutPage.checkoutTotal, "[E2E_TC_011] The Checkout total should match the Shopping Cart total").toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });
                        await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_011] The Invoice Address stage should be displayed after valid Credit Card details").toBeVisible();
                    }
                );

                await test.step(
                    "Complete the address and delivery stages",
                    async () => {
                        await checkoutWorkflowHelper.continueWithSeparateShippingAddress(invoiceAddress, shippingAddress);
                        await expect(checkoutPage.shippingAddressInput, "[E2E_TC_011] The Shipping Address field should display the entered address").toHaveValue(shippingAddress.address);
                        await expect(checkoutPage.shippingCityInput, "[E2E_TC_011] The Shipping City field should display the entered city").toHaveValue(shippingAddress.city);
                        await expect(checkoutPage.shippingZipCodeInput, "[E2E_TC_011] The Shipping ZIP Code field should display the entered ZIP code").toHaveValue(shippingAddress.zipCode);
                        await expect(checkoutPage.shippingCountryInput, "[E2E_TC_011] The Shipping Country field should display the entered country").toHaveValue(shippingAddress.country);
                        await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_011] The Delivery Type stage should be displayed").toBeVisible();
                        await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_011] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_011] The Order Summary should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_011] The Order Summary should display quantity ${quantity.displayedText}`).toContainText(quantity.displayedText);
                        await expect(checkoutPage.summaryTotal, "[E2E_TC_011] The final payable amount should match the Shopping Cart total").toHaveText(expectedTotal);
                        await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_011] The Order Summary should display Credit Card as the payment type").toContainText(e2eCheckoutData.paymentType);
                        await expect(checkoutPage.summaryCreditCardSection, "[E2E_TC_011] The Order Summary should display the entered Cardholder's Name").toContainText(creditCard.cardholderName);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_011] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_011] The Order Summary should display the Invoice City").toContainText(invoiceAddress.city);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_011] The Order Summary should display the Invoice ZIP Code").toContainText(invoiceAddress.zipCode);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_011] The Order Summary should display the Invoice Country").toContainText(invoiceAddress.country);
                        await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_011] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_011] The Order Summary should display the separate Shipping Address").toContainText(shippingAddress.address);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_011] The Order Summary should display the Shipping City").toContainText(shippingAddress.city);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_011] The Order Summary should display the Shipping ZIP Code").toContainText(shippingAddress.zipCode);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_011] The Order Summary should display the Shipping Country").toContainText(shippingAddress.country);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();
                        await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_011] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();
                        await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_011] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                        await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_011] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                        await expect(orderCompletedPage.confirmationEmailLink, "[E2E_TC_011] The confirmation email information should be displayed").toHaveText(e2eCheckoutData.orderCompletion.confirmationEmail);
                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                        expect(generatedOrderNumber, "[E2E_TC_011] A non-empty order number should be generated").not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();
                        await expect(homePage.welcomeHeading, "[E2E_TC_011] The application home page should be displayed after selecting Return to Shop").toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_011] The active Shopping Cart should be empty after the completed order").toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_012 - Verify shopper completes a purchase from Favorites using Credit Card and a separate Shipping Address",
            async ({
                homePage,
                productDetailsPage,
                productCatalogPage,
                catalogSearchPage,
                productListPage,
                productFiltersPage,
                productComparisonPage,
                shoppingCartPage,
                checkoutPage,
                orderCompletedPage,
                productWorkflowHelper,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
                checkoutWorkflowHelper,
            }) => {
                const productName = homePageData.products.favorite;
                const productStatus = addToCartData.products.favorite.status;

                await test.step(
                    "Select the available product from Favorites",
                    async () => {
                        await expect(homePage.favoritesHeading, "[E2E_TC_012] The Favorites section should be displayed").toBeVisible();
                        await expect(homePage.favoriteProductCard(productName), `[E2E_TC_012] ${productName} should be displayed in Favorites`).toBeVisible();
                        await expect(homePage.favoriteProductStatus(productName, productStatus), `[E2E_TC_012] ${productName} should be displayed as ${productStatus}`).toBeVisible();
                        await homePage.addFavoriteProductToCart(productName);
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(productName)), `[E2E_TC_012] A confirmation message should indicate that ${productName} was added to the Shopping Cart`).toBeVisible();
                    }
                );

                let expectedTotal = "";
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);

                await test.step(
                    "Open the Shopping Cart and review the selected product",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_012] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                        await expect(shoppingCartPage.cartProductName(productName), `[E2E_TC_012] ${productName} should be displayed in the Shopping Cart`).toBeVisible();
                        await expect(shoppingCartPage.cartProductQuantity(productName, quantity.displayedText), `[E2E_TC_012] ${productName} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(expectedTotal, "[E2E_TC_012] The Shopping Cart should display a non-empty total").not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(shoppingCartPage.proceedButton, "[E2E_TC_012] The Proceed button should be enabled").toBeEnabled();
                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();
                        await expect(checkoutPage.checkoutHeading, "[E2E_TC_012] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(checkoutPage.checkoutProductName(productName), `[E2E_TC_012] Checkout should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.checkoutProductQuantity(productName, quantity.displayedText), `[E2E_TC_012] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                        await expect(checkoutPage.checkoutTotal, "[E2E_TC_012] The Checkout total should match the Shopping Cart total").toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });
                        await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_012] The Invoice Address stage should be displayed after valid Credit Card details").toBeVisible();
                    }
                );

                await test.step(
                    "Complete the address and delivery stages",
                    async () => {
                        await checkoutWorkflowHelper.continueWithSeparateShippingAddress(invoiceAddress, shippingAddress);
                        await expect(checkoutPage.shippingAddressInput, "[E2E_TC_012] The Shipping Address field should display the entered address").toHaveValue(shippingAddress.address);
                        await expect(checkoutPage.shippingCityInput, "[E2E_TC_012] The Shipping City field should display the entered city").toHaveValue(shippingAddress.city);
                        await expect(checkoutPage.shippingZipCodeInput, "[E2E_TC_012] The Shipping ZIP Code field should display the entered ZIP code").toHaveValue(shippingAddress.zipCode);
                        await expect(checkoutPage.shippingCountryInput, "[E2E_TC_012] The Shipping Country field should display the entered country").toHaveValue(shippingAddress.country);
                        await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_012] The Delivery Type stage should be displayed").toBeVisible();
                        await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_012] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_012] The Order Summary should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_012] The Order Summary should display quantity ${quantity.displayedText}`).toContainText(quantity.displayedText);
                        await expect(checkoutPage.summaryTotal, "[E2E_TC_012] The final payable amount should match the Shopping Cart total").toHaveText(expectedTotal);
                        await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_012] The Order Summary should display Credit Card as the payment type").toContainText(e2eCheckoutData.paymentType);
                        await expect(checkoutPage.summaryCreditCardSection, "[E2E_TC_012] The Order Summary should display the entered Cardholder's Name").toContainText(creditCard.cardholderName);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_012] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_012] The Order Summary should display the Invoice City").toContainText(invoiceAddress.city);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_012] The Order Summary should display the Invoice ZIP Code").toContainText(invoiceAddress.zipCode);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_012] The Order Summary should display the Invoice Country").toContainText(invoiceAddress.country);
                        await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_012] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_012] The Order Summary should display the separate Shipping Address").toContainText(shippingAddress.address);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_012] The Order Summary should display the Shipping City").toContainText(shippingAddress.city);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_012] The Order Summary should display the Shipping ZIP Code").toContainText(shippingAddress.zipCode);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_012] The Order Summary should display the Shipping Country").toContainText(shippingAddress.country);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();
                        await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_012] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();
                        await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_012] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                        await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_012] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                        await expect(orderCompletedPage.confirmationEmailLink, "[E2E_TC_012] The confirmation email information should be displayed").toHaveText(e2eCheckoutData.orderCompletion.confirmationEmail);
                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                        expect(generatedOrderNumber, "[E2E_TC_012] A non-empty order number should be generated").not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();
                        await expect(homePage.welcomeHeading, "[E2E_TC_012] The application home page should be displayed after selecting Return to Shop").toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_012] The active Shopping Cart should be empty after the completed order").toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_013 - Verify shopper purchases a product found using a partial search term with Credit Card and a separate Shipping Address",
            async ({
                homePage,
                productDetailsPage,
                productCatalogPage,
                catalogSearchPage,
                productListPage,
                productFiltersPage,
                productComparisonPage,
                shoppingCartPage,
                checkoutPage,
                orderCompletedPage,
                productWorkflowHelper,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
                checkoutWorkflowHelper,
            }) => {
                const productName = catalogSearchData.completeProductName;

                await test.step(
                    "Search using the partial term and select the available product",
                    async () => {
                        await catalogSearchPage.enterSearchTerm(catalogSearchData.partialTerm);
                        await expect(catalogSearchPage.searchField, "[E2E_TC_013] The search field should display the entered partial search term").toHaveValue(catalogSearchData.partialTerm);
                        await expect(catalogSearchPage.searchResult(productName), `[E2E_TC_013] ${productName} should be displayed in the search results`).toBeVisible();
                        await catalogSearchPage.selectSearchResult(productName);
                        await expect(productDetailsPage.productStatus(productName, productDetailsData.flatScreenTvs.primaryProduct.status), `[E2E_TC_013] ${productName} should be displayed as Available`).toBeVisible();
                        await productDetailsPage.addProductToCart();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(productName)), `[E2E_TC_013] A confirmation message should indicate that ${productName} was added to the Shopping Cart`).toBeVisible();
                    }
                );

                let expectedTotal = "";
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);

                await test.step(
                    "Open the Shopping Cart and review the selected product",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_013] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                        await expect(shoppingCartPage.cartProductName(productName), `[E2E_TC_013] ${productName} should be displayed in the Shopping Cart`).toBeVisible();
                        await expect(shoppingCartPage.cartProductQuantity(productName, quantity.displayedText), `[E2E_TC_013] ${productName} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(expectedTotal, "[E2E_TC_013] The Shopping Cart should display a non-empty total").not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(shoppingCartPage.proceedButton, "[E2E_TC_013] The Proceed button should be enabled").toBeEnabled();
                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();
                        await expect(checkoutPage.checkoutHeading, "[E2E_TC_013] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(checkoutPage.checkoutProductName(productName), `[E2E_TC_013] Checkout should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.checkoutProductQuantity(productName, quantity.displayedText), `[E2E_TC_013] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                        await expect(checkoutPage.checkoutTotal, "[E2E_TC_013] The Checkout total should match the Shopping Cart total").toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });
                        await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_013] The Invoice Address stage should be displayed after valid Credit Card details").toBeVisible();
                    }
                );

                await test.step(
                    "Complete the address and delivery stages",
                    async () => {
                        await checkoutWorkflowHelper.continueWithSeparateShippingAddress(invoiceAddress, shippingAddress);
                        await expect(checkoutPage.shippingAddressInput, "[E2E_TC_013] The Shipping Address field should display the entered address").toHaveValue(shippingAddress.address);
                        await expect(checkoutPage.shippingCityInput, "[E2E_TC_013] The Shipping City field should display the entered city").toHaveValue(shippingAddress.city);
                        await expect(checkoutPage.shippingZipCodeInput, "[E2E_TC_013] The Shipping ZIP Code field should display the entered ZIP code").toHaveValue(shippingAddress.zipCode);
                        await expect(checkoutPage.shippingCountryInput, "[E2E_TC_013] The Shipping Country field should display the entered country").toHaveValue(shippingAddress.country);
                        await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_013] The Delivery Type stage should be displayed").toBeVisible();
                        await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_013] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_013] The Order Summary should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_013] The Order Summary should display quantity ${quantity.displayedText}`).toContainText(quantity.displayedText);
                        await expect(checkoutPage.summaryTotal, "[E2E_TC_013] The final payable amount should match the Shopping Cart total").toHaveText(expectedTotal);
                        await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_013] The Order Summary should display Credit Card as the payment type").toContainText(e2eCheckoutData.paymentType);
                        await expect(checkoutPage.summaryCreditCardSection, "[E2E_TC_013] The Order Summary should display the entered Cardholder's Name").toContainText(creditCard.cardholderName);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_013] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_013] The Order Summary should display the Invoice City").toContainText(invoiceAddress.city);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_013] The Order Summary should display the Invoice ZIP Code").toContainText(invoiceAddress.zipCode);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_013] The Order Summary should display the Invoice Country").toContainText(invoiceAddress.country);
                        await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_013] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_013] The Order Summary should display the separate Shipping Address").toContainText(shippingAddress.address);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_013] The Order Summary should display the Shipping City").toContainText(shippingAddress.city);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_013] The Order Summary should display the Shipping ZIP Code").toContainText(shippingAddress.zipCode);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_013] The Order Summary should display the Shipping Country").toContainText(shippingAddress.country);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();
                        await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_013] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();
                        await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_013] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                        await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_013] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                        await expect(orderCompletedPage.confirmationEmailLink, "[E2E_TC_013] The confirmation email information should be displayed").toHaveText(e2eCheckoutData.orderCompletion.confirmationEmail);
                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                        expect(generatedOrderNumber, "[E2E_TC_013] A non-empty order number should be generated").not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();
                        await expect(homePage.welcomeHeading, "[E2E_TC_013] The application home page should be displayed after selecting Return to Shop").toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_013] The active Shopping Cart should be empty after the completed order").toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_014 - Verify shopper compares two products and purchases the selected product using Credit Card and a separate Shipping Address",
            async ({
                homePage,
                productDetailsPage,
                productCatalogPage,
                catalogSearchPage,
                productListPage,
                productFiltersPage,
                productComparisonPage,
                shoppingCartPage,
                checkoutPage,
                orderCompletedPage,
                productWorkflowHelper,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
                checkoutWorkflowHelper,
            }) => {
                const firstProduct = productComparisonData.products.flatWatch;
                const selectedProduct = productComparisonData.products.flatWatchHd37;
                const productName = selectedProduct.name;

                await test.step(
                    "Compare two available Flat Screen TVs and add the selected product",
                    async () => {
                        await productCatalogPage.selectCategory(productComparisonData.categories.flatScreenTvs);
                        await comparisonWorkflowHelper.addProductToComparison(firstProduct);
                        // await productCatalogPage.returnToCategoryList();
                        // await productCatalogPage.selectCategory(productComparisonData.categories.flatScreenTvs);
                        await comparisonWorkflowHelper.addProductToComparison(selectedProduct);
                        await expect(productComparisonPage.comparisonCard(firstProduct.name, firstProduct.code), `[E2E_TC_014] ${firstProduct.name} should be displayed in Product Comparison`).toBeVisible();
                        await expect(productComparisonPage.comparisonCard(selectedProduct.name, selectedProduct.code), `[E2E_TC_014] ${selectedProduct.name} should be displayed in Product Comparison`).toBeVisible();
                        await expect(productComparisonPage.productStatus(selectedProduct.name, selectedProduct.code), "[E2E_TC_014] The selected comparison product should be Available").toHaveText(selectedProduct.status);
                        await productComparisonPage.addComparedProductToCart(selectedProduct.name, selectedProduct.code);
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(productName)), `[E2E_TC_014] A confirmation message should indicate that ${productName} was added to the Shopping Cart`).toBeVisible();
                    }
                );

                let expectedTotal = "";
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);

                await test.step(
                    "Open the Shopping Cart and review the selected product",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_014] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                        await expect(shoppingCartPage.cartProductName(productName), `[E2E_TC_014] ${productName} should be displayed in the Shopping Cart`).toBeVisible();
                        await expect(shoppingCartPage.cartProductQuantity(productName, quantity.displayedText), `[E2E_TC_014] ${productName} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(expectedTotal, "[E2E_TC_014] The Shopping Cart should display a non-empty total").not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(shoppingCartPage.proceedButton, "[E2E_TC_014] The Proceed button should be enabled").toBeEnabled();
                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();
                        await expect(checkoutPage.checkoutHeading, "[E2E_TC_014] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(checkoutPage.checkoutProductName(productName), `[E2E_TC_014] Checkout should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.checkoutProductQuantity(productName, quantity.displayedText), `[E2E_TC_014] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                        await expect(checkoutPage.checkoutTotal, "[E2E_TC_014] The Checkout total should match the Shopping Cart total").toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });
                        await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_014] The Invoice Address stage should be displayed after valid Credit Card details").toBeVisible();
                    }
                );

                await test.step(
                    "Complete the address and delivery stages",
                    async () => {
                        await checkoutWorkflowHelper.continueWithSeparateShippingAddress(invoiceAddress, shippingAddress);
                        await expect(checkoutPage.shippingAddressInput, "[E2E_TC_014] The Shipping Address field should display the entered address").toHaveValue(shippingAddress.address);
                        await expect(checkoutPage.shippingCityInput, "[E2E_TC_014] The Shipping City field should display the entered city").toHaveValue(shippingAddress.city);
                        await expect(checkoutPage.shippingZipCodeInput, "[E2E_TC_014] The Shipping ZIP Code field should display the entered ZIP code").toHaveValue(shippingAddress.zipCode);
                        await expect(checkoutPage.shippingCountryInput, "[E2E_TC_014] The Shipping Country field should display the entered country").toHaveValue(shippingAddress.country);
                        await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_014] The Delivery Type stage should be displayed").toBeVisible();
                        await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_014] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_014] The Order Summary should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_014] The Order Summary should display quantity ${quantity.displayedText}`).toContainText(quantity.displayedText);
                        await expect(checkoutPage.summaryTotal, "[E2E_TC_014] The final payable amount should match the Shopping Cart total").toHaveText(expectedTotal);
                        await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_014] The Order Summary should display Credit Card as the payment type").toContainText(e2eCheckoutData.paymentType);
                        await expect(checkoutPage.summaryCreditCardSection, "[E2E_TC_014] The Order Summary should display the entered Cardholder's Name").toContainText(creditCard.cardholderName);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_014] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_014] The Order Summary should display the Invoice City").toContainText(invoiceAddress.city);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_014] The Order Summary should display the Invoice ZIP Code").toContainText(invoiceAddress.zipCode);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_014] The Order Summary should display the Invoice Country").toContainText(invoiceAddress.country);
                        await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_014] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_014] The Order Summary should display the separate Shipping Address").toContainText(shippingAddress.address);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_014] The Order Summary should display the Shipping City").toContainText(shippingAddress.city);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_014] The Order Summary should display the Shipping ZIP Code").toContainText(shippingAddress.zipCode);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_014] The Order Summary should display the Shipping Country").toContainText(shippingAddress.country);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();
                        await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_014] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();
                        await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_014] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                        await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_014] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                        await expect(orderCompletedPage.confirmationEmailLink, "[E2E_TC_014] The confirmation email information should be displayed").toHaveText(e2eCheckoutData.orderCompletion.confirmationEmail);
                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                        expect(generatedOrderNumber, "[E2E_TC_014] A non-empty order number should be generated").not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();
                        await expect(homePage.welcomeHeading, "[E2E_TC_014] The application home page should be displayed after selecting Return to Shop").toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_014] The active Shopping Cart should be empty after the completed order").toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_015 - Verify shopper purchases an available filtered product using Credit Card and a separate Shipping Address",
            async ({
                homePage,
                productDetailsPage,
                productCatalogPage,
                catalogSearchPage,
                productListPage,
                productFiltersPage,
                productComparisonPage,
                shoppingCartPage,
                checkoutPage,
                orderCompletedPage,
                productWorkflowHelper,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
                checkoutWorkflowHelper,
            }) => {
                const product = shoppingCartData.products.portableDvdPlayer;
                const productName = product.name;

                await test.step(
                    "Filter the Accessories category and select the available product",
                    async () => {
                        await filterWorkflowHelper.openFiltersForCategory(shoppingCartData.categories.accessories);
                        await productFiltersPage.openFilterGroup(productFiltersData.groups.availability);
                        await productFiltersPage.selectFilterOption(productFiltersData.availability.available);
                        await productFiltersPage.applyFilters();
                        await expect(productListPage.productName(productName), `[E2E_TC_015] ${productName} should remain in the filtered product list`).toBeVisible();
                        await expect(productListPage.productStatus(productName, product.status), `[E2E_TC_015] ${productName} should be displayed as Available`).toBeVisible();
                        await productListPage.selectProduct(productName);
                        await productDetailsPage.addProductToCart();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(productName)), `[E2E_TC_015] A confirmation message should indicate that ${productName} was added to the Shopping Cart`).toBeVisible();
                    }
                );

                let expectedTotal = "";
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);

                await test.step(
                    "Open the Shopping Cart and review the selected product",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_015] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                        await expect(shoppingCartPage.cartProductName(productName), `[E2E_TC_015] ${productName} should be displayed in the Shopping Cart`).toBeVisible();
                        await expect(shoppingCartPage.cartProductQuantity(productName, quantity.displayedText), `[E2E_TC_015] ${productName} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(expectedTotal, "[E2E_TC_015] The Shopping Cart should display a non-empty total").not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(shoppingCartPage.proceedButton, "[E2E_TC_015] The Proceed button should be enabled").toBeEnabled();
                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();
                        await expect(checkoutPage.checkoutHeading, "[E2E_TC_015] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(checkoutPage.checkoutProductName(productName), `[E2E_TC_015] Checkout should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.checkoutProductQuantity(productName, quantity.displayedText), `[E2E_TC_015] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                        await expect(checkoutPage.checkoutTotal, "[E2E_TC_015] The Checkout total should match the Shopping Cart total").toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });
                        await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_015] The Invoice Address stage should be displayed after valid Credit Card details").toBeVisible();
                    }
                );

                await test.step(
                    "Complete the address and delivery stages",
                    async () => {
                        await checkoutWorkflowHelper.continueWithSeparateShippingAddress(invoiceAddress, shippingAddress);
                        await expect(checkoutPage.shippingAddressInput, "[E2E_TC_015] The Shipping Address field should display the entered address").toHaveValue(shippingAddress.address);
                        await expect(checkoutPage.shippingCityInput, "[E2E_TC_015] The Shipping City field should display the entered city").toHaveValue(shippingAddress.city);
                        await expect(checkoutPage.shippingZipCodeInput, "[E2E_TC_015] The Shipping ZIP Code field should display the entered ZIP code").toHaveValue(shippingAddress.zipCode);
                        await expect(checkoutPage.shippingCountryInput, "[E2E_TC_015] The Shipping Country field should display the entered country").toHaveValue(shippingAddress.country);
                        await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_015] The Delivery Type stage should be displayed").toBeVisible();
                        await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_015] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_015] The Order Summary should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_015] The Order Summary should display quantity ${quantity.displayedText}`).toContainText(quantity.displayedText);
                        await expect(checkoutPage.summaryTotal, "[E2E_TC_015] The final payable amount should match the Shopping Cart total").toHaveText(expectedTotal);
                        await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_015] The Order Summary should display Credit Card as the payment type").toContainText(e2eCheckoutData.paymentType);
                        await expect(checkoutPage.summaryCreditCardSection, "[E2E_TC_015] The Order Summary should display the entered Cardholder's Name").toContainText(creditCard.cardholderName);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_015] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_015] The Order Summary should display the Invoice City").toContainText(invoiceAddress.city);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_015] The Order Summary should display the Invoice ZIP Code").toContainText(invoiceAddress.zipCode);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_015] The Order Summary should display the Invoice Country").toContainText(invoiceAddress.country);
                        await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_015] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_015] The Order Summary should display the separate Shipping Address").toContainText(shippingAddress.address);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_015] The Order Summary should display the Shipping City").toContainText(shippingAddress.city);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_015] The Order Summary should display the Shipping ZIP Code").toContainText(shippingAddress.zipCode);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_015] The Order Summary should display the Shipping Country").toContainText(shippingAddress.country);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();
                        await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_015] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();
                        await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_015] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                        await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_015] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                        await expect(orderCompletedPage.confirmationEmailLink, "[E2E_TC_015] The confirmation email information should be displayed").toHaveText(e2eCheckoutData.orderCompletion.confirmationEmail);
                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                        expect(generatedOrderNumber, "[E2E_TC_015] A non-empty order number should be generated").not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();
                        await expect(homePage.welcomeHeading, "[E2E_TC_015] The application home page should be displayed after selecting Return to Shop").toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_015] The active Shopping Cart should be empty after the completed order").toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_016 - Verify shopper purchases an available product matching Availability, Price, and Supplier filters using Credit Card and a separate Shipping Address",
            async ({
                homePage,
                productDetailsPage,
                productCatalogPage,
                catalogSearchPage,
                productListPage,
                productFiltersPage,
                productComparisonPage,
                shoppingCartPage,
                checkoutPage,
                orderCompletedPage,
                productWorkflowHelper,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
                checkoutWorkflowHelper,
            }) => {
                const product = shoppingCartData.products.portableDvdPlayer;
                const productName = product.name;

                await test.step(
                    "Filter the Accessories category and select the available product",
                    async () => {
                        await filterWorkflowHelper.openFiltersForCategory(shoppingCartData.categories.accessories);
                        await filterWorkflowHelper.configureAllFilters({
                            availabilityGroup: productFiltersData.groups.availability,
                            availabilityOption: productFiltersData.availability.available,
                            priceGroup: productFiltersData.groups.price,
                            maximumPrice: productFiltersData.price.selectedMaximum,
                            supplierGroup: productFiltersData.groups.supplier,
                            supplierOption: productFiltersData.suppliers.titanium,
                        });
                        await expect(productListPage.productName(productName), `[E2E_TC_016] ${productName} should remain in the filtered product list`).toBeVisible();
                        await expect(productListPage.productStatus(productName, product.status), `[E2E_TC_016] ${productName} should be displayed as Available`).toBeVisible();
                        await productListPage.selectProduct(productName);
                        await productDetailsPage.addProductToCart();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(productName)), `[E2E_TC_016] A confirmation message should indicate that ${productName} was added to the Shopping Cart`).toBeVisible();
                    }
                );

                let expectedTotal = "";
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);

                await test.step(
                    "Open the Shopping Cart and review the selected product",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_016] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                        await expect(shoppingCartPage.cartProductName(productName), `[E2E_TC_016] ${productName} should be displayed in the Shopping Cart`).toBeVisible();
                        await expect(shoppingCartPage.cartProductQuantity(productName, quantity.displayedText), `[E2E_TC_016] ${productName} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(expectedTotal, "[E2E_TC_016] The Shopping Cart should display a non-empty total").not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(shoppingCartPage.proceedButton, "[E2E_TC_016] The Proceed button should be enabled").toBeEnabled();
                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();
                        await expect(checkoutPage.checkoutHeading, "[E2E_TC_016] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(checkoutPage.checkoutProductName(productName), `[E2E_TC_016] Checkout should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.checkoutProductQuantity(productName, quantity.displayedText), `[E2E_TC_016] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                        await expect(checkoutPage.checkoutTotal, "[E2E_TC_016] The Checkout total should match the Shopping Cart total").toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });
                        await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_016] The Invoice Address stage should be displayed after valid Credit Card details").toBeVisible();
                    }
                );

                await test.step(
                    "Complete the address and delivery stages",
                    async () => {
                        await checkoutWorkflowHelper.continueWithSeparateShippingAddress(invoiceAddress, shippingAddress);
                        await expect(checkoutPage.shippingAddressInput, "[E2E_TC_016] The Shipping Address field should display the entered address").toHaveValue(shippingAddress.address);
                        await expect(checkoutPage.shippingCityInput, "[E2E_TC_016] The Shipping City field should display the entered city").toHaveValue(shippingAddress.city);
                        await expect(checkoutPage.shippingZipCodeInput, "[E2E_TC_016] The Shipping ZIP Code field should display the entered ZIP code").toHaveValue(shippingAddress.zipCode);
                        await expect(checkoutPage.shippingCountryInput, "[E2E_TC_016] The Shipping Country field should display the entered country").toHaveValue(shippingAddress.country);
                        await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_016] The Delivery Type stage should be displayed").toBeVisible();
                        await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_016] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_016] The Order Summary should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_016] The Order Summary should display quantity ${quantity.displayedText}`).toContainText(quantity.displayedText);
                        await expect(checkoutPage.summaryTotal, "[E2E_TC_016] The final payable amount should match the Shopping Cart total").toHaveText(expectedTotal);
                        await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_016] The Order Summary should display Credit Card as the payment type").toContainText(e2eCheckoutData.paymentType);
                        await expect(checkoutPage.summaryCreditCardSection, "[E2E_TC_016] The Order Summary should display the entered Cardholder's Name").toContainText(creditCard.cardholderName);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_016] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_016] The Order Summary should display the Invoice City").toContainText(invoiceAddress.city);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_016] The Order Summary should display the Invoice ZIP Code").toContainText(invoiceAddress.zipCode);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_016] The Order Summary should display the Invoice Country").toContainText(invoiceAddress.country);
                        await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_016] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_016] The Order Summary should display the separate Shipping Address").toContainText(shippingAddress.address);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_016] The Order Summary should display the Shipping City").toContainText(shippingAddress.city);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_016] The Order Summary should display the Shipping ZIP Code").toContainText(shippingAddress.zipCode);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_016] The Order Summary should display the Shipping Country").toContainText(shippingAddress.country);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();
                        await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_016] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();
                        await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_016] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                        await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_016] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                        await expect(orderCompletedPage.confirmationEmailLink, "[E2E_TC_016] The confirmation email information should be displayed").toHaveText(e2eCheckoutData.orderCompletion.confirmationEmail);
                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                        expect(generatedOrderNumber, "[E2E_TC_016] A non-empty order number should be generated").not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();
                        await expect(homePage.welcomeHeading, "[E2E_TC_016] The application home page should be displayed after selecting Return to Shop").toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_016] The active Shopping Cart should be empty after the completed order").toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_017 - Verify shopper completes a purchase of an out-of-stock product selected from a category using Credit Card",
            async ({
                page,
                homePage,
                productDetailsPage,
                productCatalogPage,
                catalogSearchPage,
                productListPage,
                productFiltersPage,
                productComparisonPage,
                shoppingCartPage,
                checkoutPage,
                orderCompletedPage,
                productWorkflowHelper,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
                checkoutWorkflowHelper,
            }) => {
                const product =
                    productComparisonData.products
                        .widescreenDvdPlayer;

                const productName = product.name;
                await test.step(
                    `Open the Accessories category and select ${product.name}`,
                    async () => {
                        await productWorkflowHelper.openProductFromCategory(
                            shoppingCartData.categories.accessories,
                            product.name
                        );
                        await expect(
                            productDetailsPage.productName(product.name),
                            `[E2E_TC_017] The Product Details view should display ${product.name}`
                        ).toBeVisible();
                        await expect(
                            productDetailsPage.productStatus(product.name, product.status),
                            `[E2E_TC_017] ${product.name} should be displayed as ${product.status}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    `Add ${product.name} to the Shopping Cart and accept delayed shipment`,
                    async () => {
                        await productDetailsPage.addProductToCart();
                        await expect(
                            shoppingCartPage.dialogMessage(productComparisonData.dialogs.outOfStockMessage),
                            `[E2E_TC_017] The delayed-shipment confirmation message should be displayed for ${product.name}`
                        ).toBeVisible();
                        await shoppingCartPage.selectDialogAction(productComparisonData.dialogs.buttons.ok);
                        await expect(
                            shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(product.name)),
                            `[E2E_TC_017] A confirmation message should indicate that ${product.name} was added to the Shopping Cart`
                        ).toBeVisible();
                    }
                );

                let expectedTotal = "";
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);

                await test.step(
                    "Open the Shopping Cart and review the selected product",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_017] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                        await expect(shoppingCartPage.cartProductName(productName), `[E2E_TC_017] ${productName} should be displayed in the Shopping Cart`).toBeVisible();
                        await expect(shoppingCartPage.cartProductQuantity(productName, quantity.displayedText), `[E2E_TC_017] ${productName} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(expectedTotal, "[E2E_TC_017] The Shopping Cart should display a non-empty total").not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(shoppingCartPage.proceedButton, "[E2E_TC_017] The Proceed button should be enabled").toBeEnabled();
                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();
                        await expect(checkoutPage.checkoutHeading, "[E2E_TC_017] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(checkoutPage.checkoutProductName(productName), `[E2E_TC_017] Checkout should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.checkoutProductQuantity(productName, quantity.displayedText), `[E2E_TC_017] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                        await expect(checkoutPage.checkoutTotal, "[E2E_TC_017] The Checkout total should match the Shopping Cart total").toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });
                        await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_017] The Invoice Address stage should be displayed after valid Credit Card details").toBeVisible();
                    }
                );

                await test.step(
                    "Complete the address and delivery stages",
                    async () => {
                        await checkoutWorkflowHelper.continueWithInvoiceAddressAsShipping(invoiceAddress);
                        await expect(checkoutPage.differentShippingAddressCheckbox, "[E2E_TC_017] Use Different Address for Delivery should remain unselected").not.toBeChecked();
                        await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_017] The Delivery Type stage should be displayed").toBeVisible();
                        await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_017] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_017] The Order Summary should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_017] The Order Summary should display quantity ${quantity.displayedText}`).toContainText(quantity.displayedText);
                        await expect(checkoutPage.summaryTotal, "[E2E_TC_017] The final payable amount should match the Shopping Cart total").toHaveText(expectedTotal);
                        await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_017] The Order Summary should display Credit Card as the payment type").toContainText(e2eCheckoutData.paymentType);
                        await expect(checkoutPage.summaryCreditCardSection, "[E2E_TC_017] The Order Summary should display the entered Cardholder's Name").toContainText(creditCard.cardholderName);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_017] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_017] The Order Summary should display the Invoice City").toContainText(invoiceAddress.city);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_017] The Order Summary should display the Invoice ZIP Code").toContainText(invoiceAddress.zipCode);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_017] The Order Summary should display the Invoice Country").toContainText(invoiceAddress.country);
                        await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_017] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_017] The Shipping Address should be shown as the Invoice Address").toContainText(e2eCheckoutData.sameAsInvoiceAddressText);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();
                        await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_017] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();
                        await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_017] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                        await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_017] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                        await expect(orderCompletedPage.confirmationEmailLink, "[E2E_TC_017] The confirmation email information should be displayed").toHaveText(e2eCheckoutData.orderCompletion.confirmationEmail);
                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                        expect(generatedOrderNumber, "[E2E_TC_017] A non-empty order number should be generated").not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();
                        await expect(homePage.welcomeHeading, "[E2E_TC_017] The application home page should be displayed after selecting Return to Shop").toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_017] The active Shopping Cart should be empty after the completed order").toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_018 - Verify shopper completes a purchase of an out-of-stock product from Recently Viewed Items using Credit Card",
            async ({
                page,
                homePage,
                productDetailsPage,
                productCatalogPage,
                catalogSearchPage,
                productListPage,
                productFiltersPage,
                productComparisonPage,
                shoppingCartPage,
                checkoutPage,
                orderCompletedPage,
                productWorkflowHelper,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
                checkoutWorkflowHelper,
            }) => {
                let productName = "";

                await test.step(
                    "Select an out-of-stock product from Recently Viewed Items and accept delayed shipment",
                    async () => {
                        await expect(homePage.recentlyViewedItemsHeading, "[E2E_TC_018] The Recently Viewed Items section should be displayed").toBeVisible();
                        const productCard = homePage.recentlyViewedItemsPanel.locator("div.sapUiRespGrid").filter({ has: page.getByText(productFiltersData.availability.outOfStock, { exact: true }) }).first();
                        await expect(productCard, "[E2E_TC_018] At least one Out of Stock product should be displayed in Recently Viewed Items").toBeVisible();
                        productName = (await productCard.getByRole("link").first().innerText()).trim();
                        expect(productName, "[E2E_TC_018] The selected out-of-stock product name should be captured").not.toBe("");
                        await homePage.addToShoppingCartButton(productCard).click();
                        await expect(shoppingCartPage.dialogMessage(productComparisonData.dialogs.outOfStockMessage), "[E2E_TC_018] The delayed-shipment confirmation message should be displayed").toBeVisible();
                        await shoppingCartPage.selectDialogAction(productComparisonData.dialogs.buttons.ok);
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(productName)), `[E2E_TC_018] A confirmation message should indicate that ${productName} was added to the Shopping Cart`).toBeVisible();
                    }
                );

                let expectedTotal = "";
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);

                await test.step(
                    "Open the Shopping Cart and review the selected product",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_018] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                        await expect(shoppingCartPage.cartProductName(productName), `[E2E_TC_018] ${productName} should be displayed in the Shopping Cart`).toBeVisible();
                        await expect(shoppingCartPage.cartProductQuantity(productName, quantity.displayedText), `[E2E_TC_018] ${productName} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(expectedTotal, "[E2E_TC_018] The Shopping Cart should display a non-empty total").not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(shoppingCartPage.proceedButton, "[E2E_TC_018] The Proceed button should be enabled").toBeEnabled();
                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();
                        await expect(checkoutPage.checkoutHeading, "[E2E_TC_018] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(checkoutPage.checkoutProductName(productName), `[E2E_TC_018] Checkout should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.checkoutProductQuantity(productName, quantity.displayedText), `[E2E_TC_018] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                        await expect(checkoutPage.checkoutTotal, "[E2E_TC_018] The Checkout total should match the Shopping Cart total").toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });
                        await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_018] The Invoice Address stage should be displayed after valid Credit Card details").toBeVisible();
                    }
                );

                await test.step(
                    "Complete the address and delivery stages",
                    async () => {
                        await checkoutWorkflowHelper.continueWithInvoiceAddressAsShipping(invoiceAddress);
                        await expect(checkoutPage.differentShippingAddressCheckbox, "[E2E_TC_018] Use Different Address for Delivery should remain unselected").not.toBeChecked();
                        await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_018] The Delivery Type stage should be displayed").toBeVisible();
                        await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_018] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_018] The Order Summary should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_018] The Order Summary should display quantity ${quantity.displayedText}`).toContainText(quantity.displayedText);
                        await expect(checkoutPage.summaryTotal, "[E2E_TC_018] The final payable amount should match the Shopping Cart total").toHaveText(expectedTotal);
                        await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_018] The Order Summary should display Credit Card as the payment type").toContainText(e2eCheckoutData.paymentType);
                        await expect(checkoutPage.summaryCreditCardSection, "[E2E_TC_018] The Order Summary should display the entered Cardholder's Name").toContainText(creditCard.cardholderName);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_018] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_018] The Order Summary should display the Invoice City").toContainText(invoiceAddress.city);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_018] The Order Summary should display the Invoice ZIP Code").toContainText(invoiceAddress.zipCode);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_018] The Order Summary should display the Invoice Country").toContainText(invoiceAddress.country);
                        await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_018] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_018] The Shipping Address should be shown as the Invoice Address").toContainText(e2eCheckoutData.sameAsInvoiceAddressText);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();
                        await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_018] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();
                        await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_018] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                        await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_018] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                        await expect(orderCompletedPage.confirmationEmailLink, "[E2E_TC_018] The confirmation email information should be displayed").toHaveText(e2eCheckoutData.orderCompletion.confirmationEmail);
                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                        expect(generatedOrderNumber, "[E2E_TC_018] A non-empty order number should be generated").not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();
                        await expect(homePage.welcomeHeading, "[E2E_TC_018] The application home page should be displayed after selecting Return to Shop").toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_018] The active Shopping Cart should be empty after the completed order").toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_019 - Verify shopper completes a purchase of an out-of-stock product from Favorites using Credit Card",
            async ({
                page,
                homePage,
                productDetailsPage,
                productCatalogPage,
                catalogSearchPage,
                productListPage,
                productFiltersPage,
                productComparisonPage,
                shoppingCartPage,
                checkoutPage,
                orderCompletedPage,
                productWorkflowHelper,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
                checkoutWorkflowHelper,
            }) => {
                let productName = "";

                await test.step(
                    "Select an out-of-stock product from Favorites and accept delayed shipment",
                    async () => {
                        await expect(homePage.favoritesHeading, "[E2E_TC_019] The Favorites section should be displayed").toBeVisible();
                        const productCard = homePage.favoritesPanel.locator("div.sapUiRespGrid").filter({ has: page.getByText(productFiltersData.availability.outOfStock, { exact: true }) }).first();
                        await expect(productCard, "[E2E_TC_019] At least one Out of Stock product should be displayed in Favorites").toBeVisible();
                        productName = (await productCard.getByRole("link").first().innerText()).trim();
                        expect(productName, "[E2E_TC_019] The selected out-of-stock product name should be captured").not.toBe("");
                        await homePage.addToShoppingCartButton(productCard).click();
                        await expect(shoppingCartPage.dialogMessage(productComparisonData.dialogs.outOfStockMessage), "[E2E_TC_019] The delayed-shipment confirmation message should be displayed").toBeVisible();
                        await shoppingCartPage.selectDialogAction(productComparisonData.dialogs.buttons.ok);
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(productName)), `[E2E_TC_019] A confirmation message should indicate that ${productName} was added to the Shopping Cart`).toBeVisible();
                    }
                );

                let expectedTotal = "";
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);

                await test.step(
                    "Open the Shopping Cart and review the selected product",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_019] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                        await expect(shoppingCartPage.cartProductName(productName), `[E2E_TC_019] ${productName} should be displayed in the Shopping Cart`).toBeVisible();
                        await expect(shoppingCartPage.cartProductQuantity(productName, quantity.displayedText), `[E2E_TC_019] ${productName} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(expectedTotal, "[E2E_TC_019] The Shopping Cart should display a non-empty total").not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(shoppingCartPage.proceedButton, "[E2E_TC_019] The Proceed button should be enabled").toBeEnabled();
                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();
                        await expect(checkoutPage.checkoutHeading, "[E2E_TC_019] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(checkoutPage.checkoutProductName(productName), `[E2E_TC_019] Checkout should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.checkoutProductQuantity(productName, quantity.displayedText), `[E2E_TC_019] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                        await expect(checkoutPage.checkoutTotal, "[E2E_TC_019] The Checkout total should match the Shopping Cart total").toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });
                        await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_019] The Invoice Address stage should be displayed after valid Credit Card details").toBeVisible();
                    }
                );

                await test.step(
                    "Complete the address and delivery stages",
                    async () => {
                        await checkoutWorkflowHelper.continueWithInvoiceAddressAsShipping(invoiceAddress);
                        await expect(checkoutPage.differentShippingAddressCheckbox, "[E2E_TC_019] Use Different Address for Delivery should remain unselected").not.toBeChecked();
                        await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_019] The Delivery Type stage should be displayed").toBeVisible();
                        await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_019] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_019] The Order Summary should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_019] The Order Summary should display quantity ${quantity.displayedText}`).toContainText(quantity.displayedText);
                        await expect(checkoutPage.summaryTotal, "[E2E_TC_019] The final payable amount should match the Shopping Cart total").toHaveText(expectedTotal);
                        await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_019] The Order Summary should display Credit Card as the payment type").toContainText(e2eCheckoutData.paymentType);
                        await expect(checkoutPage.summaryCreditCardSection, "[E2E_TC_019] The Order Summary should display the entered Cardholder's Name").toContainText(creditCard.cardholderName);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_019] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_019] The Order Summary should display the Invoice City").toContainText(invoiceAddress.city);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_019] The Order Summary should display the Invoice ZIP Code").toContainText(invoiceAddress.zipCode);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_019] The Order Summary should display the Invoice Country").toContainText(invoiceAddress.country);
                        await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_019] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_019] The Shipping Address should be shown as the Invoice Address").toContainText(e2eCheckoutData.sameAsInvoiceAddressText);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();
                        await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_019] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();
                        await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_019] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                        await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_019] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                        await expect(orderCompletedPage.confirmationEmailLink, "[E2E_TC_019] The confirmation email information should be displayed").toHaveText(e2eCheckoutData.orderCompletion.confirmationEmail);
                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                        expect(generatedOrderNumber, "[E2E_TC_019] A non-empty order number should be generated").not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();
                        await expect(homePage.welcomeHeading, "[E2E_TC_019] The application home page should be displayed after selecting Return to Shop").toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_019] The active Shopping Cart should be empty after the completed order").toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_020 - Verify shopper purchases an out-of-stock product found using a partial search term with Credit Card",
            async ({
                page,
                homePage,
                productDetailsPage,
                productCatalogPage,
                catalogSearchPage,
                productListPage,
                productFiltersPage,
                productComparisonPage,
                shoppingCartPage,
                checkoutPage,
                orderCompletedPage,
                productWorkflowHelper,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
                checkoutWorkflowHelper,
            }) => {
                const product =
                    productComparisonData.products
                        .widescreenDvdPlayer;

                const productName = product.name;
                const partialSearchTerm = product.name
                    .split(" ")
                    .slice(0, 2)
                    .join(" ");

                await test.step(
                    `Search using a partial term for ${product.name}`,
                    async () => {
                        await catalogSearchPage.enterSearchTerm(partialSearchTerm);
                        await expect(
                            catalogSearchPage.searchField,
                            `[E2E_TC_020] The search field should display the derived partial search term`
                        ).toHaveValue(partialSearchTerm);
                        await expect(
                            catalogSearchPage.searchResult(product.name),
                            `[E2E_TC_020] ${product.name} should be displayed in the search results`
                        ).toBeVisible();
                        await catalogSearchPage.selectSearchResult(product.name);
                        await expect(
                            productDetailsPage.productStatus(product.name, product.status),
                            `[E2E_TC_020] ${product.name} should be displayed as ${product.status}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    `Add ${product.name} to the Shopping Cart and accept delayed shipment`,
                    async () => {
                        await productDetailsPage.addProductToCart();
                        await expect(shoppingCartPage.dialogMessage(productComparisonData.dialogs.outOfStockMessage), `[E2E_TC_020] The delayed-shipment confirmation message should be displayed`).toBeVisible();
                        await shoppingCartPage.selectDialogAction(productComparisonData.dialogs.buttons.ok);
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(product.name)), `[E2E_TC_020] A confirmation message should indicate that ${product.name} was added to the Shopping Cart`).toBeVisible();
                    }
                );

                let expectedTotal = "";
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);

                await test.step(
                    "Open the Shopping Cart and review the selected product",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_020] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                        await expect(shoppingCartPage.cartProductName(productName), `[E2E_TC_020] ${productName} should be displayed in the Shopping Cart`).toBeVisible();
                        await expect(shoppingCartPage.cartProductQuantity(productName, quantity.displayedText), `[E2E_TC_020] ${productName} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(expectedTotal, "[E2E_TC_020] The Shopping Cart should display a non-empty total").not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(shoppingCartPage.proceedButton, "[E2E_TC_020] The Proceed button should be enabled").toBeEnabled();
                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();
                        await expect(checkoutPage.checkoutHeading, "[E2E_TC_020] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(checkoutPage.checkoutProductName(productName), `[E2E_TC_020] Checkout should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.checkoutProductQuantity(productName, quantity.displayedText), `[E2E_TC_020] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                        await expect(checkoutPage.checkoutTotal, "[E2E_TC_020] The Checkout total should match the Shopping Cart total").toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });
                        await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_020] The Invoice Address stage should be displayed after valid Credit Card details").toBeVisible();
                    }
                );

                await test.step(
                    "Complete the address and delivery stages",
                    async () => {
                        await checkoutWorkflowHelper.continueWithInvoiceAddressAsShipping(invoiceAddress);
                        await expect(checkoutPage.differentShippingAddressCheckbox, "[E2E_TC_020] Use Different Address for Delivery should remain unselected").not.toBeChecked();
                        await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_020] The Delivery Type stage should be displayed").toBeVisible();
                        await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_020] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_020] The Order Summary should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_020] The Order Summary should display quantity ${quantity.displayedText}`).toContainText(quantity.displayedText);
                        await expect(checkoutPage.summaryTotal, "[E2E_TC_020] The final payable amount should match the Shopping Cart total").toHaveText(expectedTotal);
                        await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_020] The Order Summary should display Credit Card as the payment type").toContainText(e2eCheckoutData.paymentType);
                        await expect(checkoutPage.summaryCreditCardSection, "[E2E_TC_020] The Order Summary should display the entered Cardholder's Name").toContainText(creditCard.cardholderName);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_020] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_020] The Order Summary should display the Invoice City").toContainText(invoiceAddress.city);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_020] The Order Summary should display the Invoice ZIP Code").toContainText(invoiceAddress.zipCode);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_020] The Order Summary should display the Invoice Country").toContainText(invoiceAddress.country);
                        await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_020] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_020] The Shipping Address should be shown as the Invoice Address").toContainText(e2eCheckoutData.sameAsInvoiceAddressText);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();
                        await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_020] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();
                        await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_020] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                        await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_020] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                        await expect(orderCompletedPage.confirmationEmailLink, "[E2E_TC_020] The confirmation email information should be displayed").toHaveText(e2eCheckoutData.orderCompletion.confirmationEmail);
                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                        expect(generatedOrderNumber, "[E2E_TC_020] A non-empty order number should be generated").not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();
                        await expect(homePage.welcomeHeading, "[E2E_TC_020] The application home page should be displayed after selecting Return to Shop").toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_020] The active Shopping Cart should be empty after the completed order").toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_021 - Verify shopper compares two products and purchases the out-of-stock product using Credit Card",
            async ({
                page,
                homePage,
                productDetailsPage,
                productCatalogPage,
                catalogSearchPage,
                productListPage,
                productFiltersPage,
                productComparisonPage,
                shoppingCartPage,
                checkoutPage,
                orderCompletedPage,
                productWorkflowHelper,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
                checkoutWorkflowHelper,
            }) => {
                const product =
                    productComparisonData.products
                        .widescreenDvdPlayer;

                const productName = product.name;
                const availableProduct =
                    productComparisonData.products
                        .portableDvdPlayer;

                await test.step(
                    "Add the available and out-of-stock products to Product Comparison",
                    async () => {
                        await productCatalogPage.selectCategory(productComparisonData.categories.accessories);
                        await comparisonWorkflowHelper.addProductToComparison(availableProduct);
                        await comparisonWorkflowHelper.addProductToComparison(product);
                        await expect(productComparisonPage.comparisonCards, `[E2E_TC_021] Both selected products should be displayed in Product Comparison`).toHaveCount(productComparisonData.page.maximumComparisonCards);
                        await expect(productComparisonPage.productStatus(product.name, product.code), `[E2E_TC_021] ${product.name} should retain the ${product.status} status in Product Comparison`).toHaveText(product.status);
                    }
                );

                await test.step(
                    `Add the out-of-stock compared product ${product.name} to the Shopping Cart`,
                    async () => {
                        await productComparisonPage.addComparedProductToCart(product.name, product.code);
                        await expect(shoppingCartPage.dialogMessage(productComparisonData.dialogs.outOfStockMessage), `[E2E_TC_021] The delayed-shipment confirmation message should be displayed`).toBeVisible();
                        await shoppingCartPage.selectDialogAction(productComparisonData.dialogs.buttons.ok);
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(product.name)), `[E2E_TC_021] A confirmation message should indicate that ${product.name} was added to the Shopping Cart`).toBeVisible();
                    }
                );

                let expectedTotal = "";
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);

                await test.step(
                    "Open the Shopping Cart and review the selected product",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_021] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                        await expect(shoppingCartPage.cartProductName(productName), `[E2E_TC_021] ${productName} should be displayed in the Shopping Cart`).toBeVisible();
                        await expect(shoppingCartPage.cartProductQuantity(productName, quantity.displayedText), `[E2E_TC_021] ${productName} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(expectedTotal, "[E2E_TC_021] The Shopping Cart should display a non-empty total").not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(shoppingCartPage.proceedButton, "[E2E_TC_021] The Proceed button should be enabled").toBeEnabled();
                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();
                        await expect(checkoutPage.checkoutHeading, "[E2E_TC_021] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(checkoutPage.checkoutProductName(productName), `[E2E_TC_021] Checkout should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.checkoutProductQuantity(productName, quantity.displayedText), `[E2E_TC_021] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                        await expect(checkoutPage.checkoutTotal, "[E2E_TC_021] The Checkout total should match the Shopping Cart total").toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });
                        await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_021] The Invoice Address stage should be displayed after valid Credit Card details").toBeVisible();
                    }
                );

                await test.step(
                    "Complete the address and delivery stages",
                    async () => {
                        await checkoutWorkflowHelper.continueWithInvoiceAddressAsShipping(invoiceAddress);
                        await expect(checkoutPage.differentShippingAddressCheckbox, "[E2E_TC_021] Use Different Address for Delivery should remain unselected").not.toBeChecked();
                        await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_021] The Delivery Type stage should be displayed").toBeVisible();
                        await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_021] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_021] The Order Summary should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_021] The Order Summary should display quantity ${quantity.displayedText}`).toContainText(quantity.displayedText);
                        await expect(checkoutPage.summaryTotal, "[E2E_TC_021] The final payable amount should match the Shopping Cart total").toHaveText(expectedTotal);
                        await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_021] The Order Summary should display Credit Card as the payment type").toContainText(e2eCheckoutData.paymentType);
                        await expect(checkoutPage.summaryCreditCardSection, "[E2E_TC_021] The Order Summary should display the entered Cardholder's Name").toContainText(creditCard.cardholderName);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_021] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_021] The Order Summary should display the Invoice City").toContainText(invoiceAddress.city);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_021] The Order Summary should display the Invoice ZIP Code").toContainText(invoiceAddress.zipCode);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_021] The Order Summary should display the Invoice Country").toContainText(invoiceAddress.country);
                        await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_021] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_021] The Shipping Address should be shown as the Invoice Address").toContainText(e2eCheckoutData.sameAsInvoiceAddressText);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();
                        await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_021] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();
                        await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_021] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                        await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_021] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                        await expect(orderCompletedPage.confirmationEmailLink, "[E2E_TC_021] The confirmation email information should be displayed").toHaveText(e2eCheckoutData.orderCompletion.confirmationEmail);
                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                        expect(generatedOrderNumber, "[E2E_TC_021] A non-empty order number should be generated").not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();
                        await expect(homePage.welcomeHeading, "[E2E_TC_021] The application home page should be displayed after selecting Return to Shop").toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_021] The active Shopping Cart should be empty after the completed order").toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_022 - Verify shopper purchases a product filtered by Out of Stock availability using Credit Card",
            async ({
                page,
                homePage,
                productDetailsPage,
                productCatalogPage,
                catalogSearchPage,
                productListPage,
                productFiltersPage,
                productComparisonPage,
                shoppingCartPage,
                checkoutPage,
                orderCompletedPage,
                productWorkflowHelper,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
                checkoutWorkflowHelper,
            }) => {
                const product =
                    productComparisonData.products
                        .widescreenDvdPlayer;

                const productName = product.name;
                await test.step(
                    "Filter Accessories by Out of Stock availability",
                    async () => {
                        await filterWorkflowHelper.openFiltersForCategory(productFiltersData.categories.accessories);
                        await productFiltersPage.openFilterGroup(productFiltersData.groups.availability);
                        await productFiltersPage.selectFilterOption(productFiltersData.availability.outOfStock);
                        await productFiltersPage.applyFilters();
                        await expect(productListPage.productStatus(product.name, product.status), `[E2E_TC_022] ${product.name} should be displayed as ${product.status} after filtering`).toBeVisible();
                        await productListPage.selectProduct(product.name);
                        await expect(productDetailsPage.productStatus(product.name, product.status), `[E2E_TC_022] The Product Details view should retain the ${product.status} status`).toBeVisible();
                    }
                );

                await test.step(
                    `Add ${product.name} to the Shopping Cart and accept delayed shipment`,
                    async () => {
                        await productDetailsPage.addProductToCart();
                        await expect(shoppingCartPage.dialogMessage(productComparisonData.dialogs.outOfStockMessage), `[E2E_TC_022] The delayed-shipment confirmation message should be displayed`).toBeVisible();
                        await shoppingCartPage.selectDialogAction(productComparisonData.dialogs.buttons.ok);
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(product.name)), `[E2E_TC_022] A confirmation message should indicate that ${product.name} was added to the Shopping Cart`).toBeVisible();
                    }
                );

                let expectedTotal = "";
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);

                await test.step(
                    "Open the Shopping Cart and review the selected product",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_022] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                        await expect(shoppingCartPage.cartProductName(productName), `[E2E_TC_022] ${productName} should be displayed in the Shopping Cart`).toBeVisible();
                        await expect(shoppingCartPage.cartProductQuantity(productName, quantity.displayedText), `[E2E_TC_022] ${productName} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(expectedTotal, "[E2E_TC_022] The Shopping Cart should display a non-empty total").not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(shoppingCartPage.proceedButton, "[E2E_TC_022] The Proceed button should be enabled").toBeEnabled();
                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();
                        await expect(checkoutPage.checkoutHeading, "[E2E_TC_022] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(checkoutPage.checkoutProductName(productName), `[E2E_TC_022] Checkout should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.checkoutProductQuantity(productName, quantity.displayedText), `[E2E_TC_022] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                        await expect(checkoutPage.checkoutTotal, "[E2E_TC_022] The Checkout total should match the Shopping Cart total").toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });
                        await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_022] The Invoice Address stage should be displayed after valid Credit Card details").toBeVisible();
                    }
                );

                await test.step(
                    "Complete the address and delivery stages",
                    async () => {
                        await checkoutWorkflowHelper.continueWithInvoiceAddressAsShipping(invoiceAddress);
                        await expect(checkoutPage.differentShippingAddressCheckbox, "[E2E_TC_022] Use Different Address for Delivery should remain unselected").not.toBeChecked();
                        await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_022] The Delivery Type stage should be displayed").toBeVisible();
                        await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_022] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_022] The Order Summary should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_022] The Order Summary should display quantity ${quantity.displayedText}`).toContainText(quantity.displayedText);
                        await expect(checkoutPage.summaryTotal, "[E2E_TC_022] The final payable amount should match the Shopping Cart total").toHaveText(expectedTotal);
                        await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_022] The Order Summary should display Credit Card as the payment type").toContainText(e2eCheckoutData.paymentType);
                        await expect(checkoutPage.summaryCreditCardSection, "[E2E_TC_022] The Order Summary should display the entered Cardholder's Name").toContainText(creditCard.cardholderName);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_022] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_022] The Order Summary should display the Invoice City").toContainText(invoiceAddress.city);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_022] The Order Summary should display the Invoice ZIP Code").toContainText(invoiceAddress.zipCode);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_022] The Order Summary should display the Invoice Country").toContainText(invoiceAddress.country);
                        await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_022] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_022] The Shipping Address should be shown as the Invoice Address").toContainText(e2eCheckoutData.sameAsInvoiceAddressText);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();
                        await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_022] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();
                        await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_022] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                        await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_022] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                        await expect(orderCompletedPage.confirmationEmailLink, "[E2E_TC_022] The confirmation email information should be displayed").toHaveText(e2eCheckoutData.orderCompletion.confirmationEmail);
                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                        expect(generatedOrderNumber, "[E2E_TC_022] A non-empty order number should be generated").not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();
                        await expect(homePage.welcomeHeading, "[E2E_TC_022] The application home page should be displayed after selecting Return to Shop").toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_022] The active Shopping Cart should be empty after the completed order").toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_023 - Verify shopper purchases an out-of-stock product matching Availability, Price, and Supplier filters using Credit Card",
            async ({
                page,
                homePage,
                productDetailsPage,
                productCatalogPage,
                catalogSearchPage,
                productListPage,
                productFiltersPage,
                productComparisonPage,
                shoppingCartPage,
                checkoutPage,
                orderCompletedPage,
                productWorkflowHelper,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
                checkoutWorkflowHelper,
            }) => {
                const product =
                    productComparisonData.products
                        .widescreenDvdPlayer;

                const productName = product.name;
                await test.step(
                    "Apply Availability, Price, and Supplier filters for the out-of-stock product",
                    async () => {
                        await filterWorkflowHelper.openFiltersForCategory(productFiltersData.categories.accessories);
                        await filterWorkflowHelper.configureAllFilters({
                            availabilityGroup: productFiltersData.groups.availability,
                            availabilityOption: productFiltersData.availability.outOfStock,
                            priceGroup: productFiltersData.groups.price,
                            maximumPrice: productFiltersData.price.selectedMaximum,
                            supplierGroup: productFiltersData.groups.supplier,
                            supplierOption: product.supplier,
                        });
                        await expect(productFiltersPage.activeFilterHeading, `[E2E_TC_023] The combined-filter indicator should be displayed`).toHaveText(productFiltersData.activeFilterHeadings.allFilters);
                        await expect(productListPage.productStatus(product.name, product.status), `[E2E_TC_023] ${product.name} should match the applied filters`).toBeVisible();
                        await productListPage.selectProduct(product.name);
                    }
                );

                await test.step(
                    `Add ${product.name} to the Shopping Cart and accept delayed shipment`,
                    async () => {
                        await productDetailsPage.addProductToCart();
                        await expect(shoppingCartPage.dialogMessage(productComparisonData.dialogs.outOfStockMessage), `[E2E_TC_023] The delayed-shipment confirmation message should be displayed`).toBeVisible();
                        await shoppingCartPage.selectDialogAction(productComparisonData.dialogs.buttons.ok);
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(product.name)), `[E2E_TC_023] A confirmation message should indicate that ${product.name} was added to the Shopping Cart`).toBeVisible();
                    }
                );

                let expectedTotal = "";
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);

                await test.step(
                    "Open the Shopping Cart and review the selected product",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_023] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                        await expect(shoppingCartPage.cartProductName(productName), `[E2E_TC_023] ${productName} should be displayed in the Shopping Cart`).toBeVisible();
                        await expect(shoppingCartPage.cartProductQuantity(productName, quantity.displayedText), `[E2E_TC_023] ${productName} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(expectedTotal, "[E2E_TC_023] The Shopping Cart should display a non-empty total").not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(shoppingCartPage.proceedButton, "[E2E_TC_023] The Proceed button should be enabled").toBeEnabled();
                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();
                        await expect(checkoutPage.checkoutHeading, "[E2E_TC_023] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(checkoutPage.checkoutProductName(productName), `[E2E_TC_023] Checkout should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.checkoutProductQuantity(productName, quantity.displayedText), `[E2E_TC_023] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                        await expect(checkoutPage.checkoutTotal, "[E2E_TC_023] The Checkout total should match the Shopping Cart total").toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });
                        await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_023] The Invoice Address stage should be displayed after valid Credit Card details").toBeVisible();
                    }
                );

                await test.step(
                    "Complete the address and delivery stages",
                    async () => {
                        await checkoutWorkflowHelper.continueWithInvoiceAddressAsShipping(invoiceAddress);
                        await expect(checkoutPage.differentShippingAddressCheckbox, "[E2E_TC_023] Use Different Address for Delivery should remain unselected").not.toBeChecked();
                        await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_023] The Delivery Type stage should be displayed").toBeVisible();
                        await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_023] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_023] The Order Summary should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_023] The Order Summary should display quantity ${quantity.displayedText}`).toContainText(quantity.displayedText);
                        await expect(checkoutPage.summaryTotal, "[E2E_TC_023] The final payable amount should match the Shopping Cart total").toHaveText(expectedTotal);
                        await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_023] The Order Summary should display Credit Card as the payment type").toContainText(e2eCheckoutData.paymentType);
                        await expect(checkoutPage.summaryCreditCardSection, "[E2E_TC_023] The Order Summary should display the entered Cardholder's Name").toContainText(creditCard.cardholderName);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_023] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_023] The Order Summary should display the Invoice City").toContainText(invoiceAddress.city);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_023] The Order Summary should display the Invoice ZIP Code").toContainText(invoiceAddress.zipCode);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_023] The Order Summary should display the Invoice Country").toContainText(invoiceAddress.country);
                        await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_023] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_023] The Shipping Address should be shown as the Invoice Address").toContainText(e2eCheckoutData.sameAsInvoiceAddressText);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();
                        await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_023] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();
                        await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_023] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                        await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_023] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                        await expect(orderCompletedPage.confirmationEmailLink, "[E2E_TC_023] The confirmation email information should be displayed").toHaveText(e2eCheckoutData.orderCompletion.confirmationEmail);
                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                        expect(generatedOrderNumber, "[E2E_TC_023] A non-empty order number should be generated").not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();
                        await expect(homePage.welcomeHeading, "[E2E_TC_023] The application home page should be displayed after selecting Return to Shop").toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_023] The active Shopping Cart should be empty after the completed order").toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_024 - Verify shopper completes a purchase of an out-of-stock product selected from a category using Credit Card and a separate Shipping Address",
            async ({
                page,
                homePage,
                productDetailsPage,
                productCatalogPage,
                catalogSearchPage,
                productListPage,
                productFiltersPage,
                productComparisonPage,
                shoppingCartPage,
                checkoutPage,
                orderCompletedPage,
                productWorkflowHelper,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
                checkoutWorkflowHelper,
            }) => {
                const product =
                    productComparisonData.products
                        .widescreenDvdPlayer;

                const productName = product.name;
                await test.step(
                    `Open the Accessories category and select ${product.name}`,
                    async () => {
                        await productWorkflowHelper.openProductFromCategory(
                            shoppingCartData.categories.accessories,
                            product.name
                        );
                        await expect(
                            productDetailsPage.productName(product.name),
                            `[E2E_TC_024] The Product Details view should display ${product.name}`
                        ).toBeVisible();
                        await expect(
                            productDetailsPage.productStatus(product.name, product.status),
                            `[E2E_TC_024] ${product.name} should be displayed as ${product.status}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    `Add ${product.name} to the Shopping Cart and accept delayed shipment`,
                    async () => {
                        await productDetailsPage.addProductToCart();
                        await expect(
                            shoppingCartPage.dialogMessage(productComparisonData.dialogs.outOfStockMessage),
                            `[E2E_TC_024] The delayed-shipment confirmation message should be displayed for ${product.name}`
                        ).toBeVisible();
                        await shoppingCartPage.selectDialogAction(productComparisonData.dialogs.buttons.ok);
                        await expect(
                            shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(product.name)),
                            `[E2E_TC_024] A confirmation message should indicate that ${product.name} was added to the Shopping Cart`
                        ).toBeVisible();
                    }
                );

                let expectedTotal = "";
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);

                await test.step(
                    "Open the Shopping Cart and review the selected product",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_024] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                        await expect(shoppingCartPage.cartProductName(productName), `[E2E_TC_024] ${productName} should be displayed in the Shopping Cart`).toBeVisible();
                        await expect(shoppingCartPage.cartProductQuantity(productName, quantity.displayedText), `[E2E_TC_024] ${productName} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(expectedTotal, "[E2E_TC_024] The Shopping Cart should display a non-empty total").not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(shoppingCartPage.proceedButton, "[E2E_TC_024] The Proceed button should be enabled").toBeEnabled();
                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();
                        await expect(checkoutPage.checkoutHeading, "[E2E_TC_024] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(checkoutPage.checkoutProductName(productName), `[E2E_TC_024] Checkout should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.checkoutProductQuantity(productName, quantity.displayedText), `[E2E_TC_024] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                        await expect(checkoutPage.checkoutTotal, "[E2E_TC_024] The Checkout total should match the Shopping Cart total").toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });
                        await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_024] The Invoice Address stage should be displayed after valid Credit Card details").toBeVisible();
                    }
                );

                await test.step(
                    "Complete the address and delivery stages",
                    async () => {
                        await checkoutWorkflowHelper.continueWithSeparateShippingAddress(invoiceAddress, shippingAddress);
                        await expect(checkoutPage.shippingAddressInput, "[E2E_TC_024] The Shipping Address field should display the entered address").toHaveValue(shippingAddress.address);
                        await expect(checkoutPage.shippingCityInput, "[E2E_TC_024] The Shipping City field should display the entered city").toHaveValue(shippingAddress.city);
                        await expect(checkoutPage.shippingZipCodeInput, "[E2E_TC_024] The Shipping ZIP Code field should display the entered ZIP code").toHaveValue(shippingAddress.zipCode);
                        await expect(checkoutPage.shippingCountryInput, "[E2E_TC_024] The Shipping Country field should display the entered country").toHaveValue(shippingAddress.country);
                        await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_024] The Delivery Type stage should be displayed").toBeVisible();
                        await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_024] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_024] The Order Summary should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_024] The Order Summary should display quantity ${quantity.displayedText}`).toContainText(quantity.displayedText);
                        await expect(checkoutPage.summaryTotal, "[E2E_TC_024] The final payable amount should match the Shopping Cart total").toHaveText(expectedTotal);
                        await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_024] The Order Summary should display Credit Card as the payment type").toContainText(e2eCheckoutData.paymentType);
                        await expect(checkoutPage.summaryCreditCardSection, "[E2E_TC_024] The Order Summary should display the entered Cardholder's Name").toContainText(creditCard.cardholderName);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_024] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_024] The Order Summary should display the Invoice City").toContainText(invoiceAddress.city);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_024] The Order Summary should display the Invoice ZIP Code").toContainText(invoiceAddress.zipCode);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_024] The Order Summary should display the Invoice Country").toContainText(invoiceAddress.country);
                        await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_024] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_024] The Order Summary should display the separate Shipping Address").toContainText(shippingAddress.address);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_024] The Order Summary should display the Shipping City").toContainText(shippingAddress.city);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_024] The Order Summary should display the Shipping ZIP Code").toContainText(shippingAddress.zipCode);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_024] The Order Summary should display the Shipping Country").toContainText(shippingAddress.country);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();
                        await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_024] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();
                        await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_024] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                        await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_024] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                        await expect(orderCompletedPage.confirmationEmailLink, "[E2E_TC_024] The confirmation email information should be displayed").toHaveText(e2eCheckoutData.orderCompletion.confirmationEmail);
                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                        expect(generatedOrderNumber, "[E2E_TC_024] A non-empty order number should be generated").not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();
                        await expect(homePage.welcomeHeading, "[E2E_TC_024] The application home page should be displayed after selecting Return to Shop").toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_024] The active Shopping Cart should be empty after the completed order").toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_025 - Verify shopper completes a purchase of an out-of-stock product from Recently Viewed Items using Credit Card and a separate Shipping Address",
            async ({
                page,
                homePage,
                productDetailsPage,
                productCatalogPage,
                catalogSearchPage,
                productListPage,
                productFiltersPage,
                productComparisonPage,
                shoppingCartPage,
                checkoutPage,
                orderCompletedPage,
                productWorkflowHelper,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
                checkoutWorkflowHelper,
            }) => {
                let productName = "";

                await test.step(
                    "Select an out-of-stock product from Recently Viewed Items and accept delayed shipment",
                    async () => {
                        await expect(homePage.recentlyViewedItemsHeading, "[E2E_TC_025] The Recently Viewed Items section should be displayed").toBeVisible();
                        const productCard = homePage.recentlyViewedItemsPanel.locator("div.sapUiRespGrid").filter({ has: page.getByText(productFiltersData.availability.outOfStock, { exact: true }) }).first();
                        await expect(productCard, "[E2E_TC_025] At least one Out of Stock product should be displayed in Recently Viewed Items").toBeVisible();
                        productName = (await productCard.getByRole("link").first().innerText()).trim();
                        expect(productName, "[E2E_TC_025] The selected out-of-stock product name should be captured").not.toBe("");
                        await homePage.addToShoppingCartButton(productCard).click();
                        await expect(shoppingCartPage.dialogMessage(productComparisonData.dialogs.outOfStockMessage), "[E2E_TC_025] The delayed-shipment confirmation message should be displayed").toBeVisible();
                        await shoppingCartPage.selectDialogAction(productComparisonData.dialogs.buttons.ok);
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(productName)), `[E2E_TC_025] A confirmation message should indicate that ${productName} was added to the Shopping Cart`).toBeVisible();
                    }
                );

                let expectedTotal = "";
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);

                await test.step(
                    "Open the Shopping Cart and review the selected product",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_025] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                        await expect(shoppingCartPage.cartProductName(productName), `[E2E_TC_025] ${productName} should be displayed in the Shopping Cart`).toBeVisible();
                        await expect(shoppingCartPage.cartProductQuantity(productName, quantity.displayedText), `[E2E_TC_025] ${productName} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(expectedTotal, "[E2E_TC_025] The Shopping Cart should display a non-empty total").not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(shoppingCartPage.proceedButton, "[E2E_TC_025] The Proceed button should be enabled").toBeEnabled();
                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();
                        await expect(checkoutPage.checkoutHeading, "[E2E_TC_025] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(checkoutPage.checkoutProductName(productName), `[E2E_TC_025] Checkout should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.checkoutProductQuantity(productName, quantity.displayedText), `[E2E_TC_025] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                        await expect(checkoutPage.checkoutTotal, "[E2E_TC_025] The Checkout total should match the Shopping Cart total").toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });
                        await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_025] The Invoice Address stage should be displayed after valid Credit Card details").toBeVisible();
                    }
                );

                await test.step(
                    "Complete the address and delivery stages",
                    async () => {
                        await checkoutWorkflowHelper.continueWithSeparateShippingAddress(invoiceAddress, shippingAddress);
                        await expect(checkoutPage.shippingAddressInput, "[E2E_TC_025] The Shipping Address field should display the entered address").toHaveValue(shippingAddress.address);
                        await expect(checkoutPage.shippingCityInput, "[E2E_TC_025] The Shipping City field should display the entered city").toHaveValue(shippingAddress.city);
                        await expect(checkoutPage.shippingZipCodeInput, "[E2E_TC_025] The Shipping ZIP Code field should display the entered ZIP code").toHaveValue(shippingAddress.zipCode);
                        await expect(checkoutPage.shippingCountryInput, "[E2E_TC_025] The Shipping Country field should display the entered country").toHaveValue(shippingAddress.country);
                        await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_025] The Delivery Type stage should be displayed").toBeVisible();
                        await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_025] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_025] The Order Summary should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_025] The Order Summary should display quantity ${quantity.displayedText}`).toContainText(quantity.displayedText);
                        await expect(checkoutPage.summaryTotal, "[E2E_TC_025] The final payable amount should match the Shopping Cart total").toHaveText(expectedTotal);
                        await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_025] The Order Summary should display Credit Card as the payment type").toContainText(e2eCheckoutData.paymentType);
                        await expect(checkoutPage.summaryCreditCardSection, "[E2E_TC_025] The Order Summary should display the entered Cardholder's Name").toContainText(creditCard.cardholderName);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_025] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_025] The Order Summary should display the Invoice City").toContainText(invoiceAddress.city);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_025] The Order Summary should display the Invoice ZIP Code").toContainText(invoiceAddress.zipCode);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_025] The Order Summary should display the Invoice Country").toContainText(invoiceAddress.country);
                        await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_025] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_025] The Order Summary should display the separate Shipping Address").toContainText(shippingAddress.address);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_025] The Order Summary should display the Shipping City").toContainText(shippingAddress.city);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_025] The Order Summary should display the Shipping ZIP Code").toContainText(shippingAddress.zipCode);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_025] The Order Summary should display the Shipping Country").toContainText(shippingAddress.country);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();
                        await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_025] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();
                        await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_025] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                        await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_025] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                        await expect(orderCompletedPage.confirmationEmailLink, "[E2E_TC_025] The confirmation email information should be displayed").toHaveText(e2eCheckoutData.orderCompletion.confirmationEmail);
                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                        expect(generatedOrderNumber, "[E2E_TC_025] A non-empty order number should be generated").not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();
                        await expect(homePage.welcomeHeading, "[E2E_TC_025] The application home page should be displayed after selecting Return to Shop").toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_025] The active Shopping Cart should be empty after the completed order").toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_026 - Verify shopper completes a purchase of an out-of-stock product from Favorites using Credit Card and a separate Shipping Address",
            async ({
                page,
                homePage,
                productDetailsPage,
                productCatalogPage,
                catalogSearchPage,
                productListPage,
                productFiltersPage,
                productComparisonPage,
                shoppingCartPage,
                checkoutPage,
                orderCompletedPage,
                productWorkflowHelper,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
                checkoutWorkflowHelper,
            }) => {
                let productName = "";

                await test.step(
                    "Select an out-of-stock product from Favorites and accept delayed shipment",
                    async () => {
                        await expect(homePage.favoritesHeading, "[E2E_TC_026] The Favorites section should be displayed").toBeVisible();
                        const productCard = homePage.favoritesPanel.locator("div.sapUiRespGrid").filter({ has: page.getByText(productFiltersData.availability.outOfStock, { exact: true }) }).first();
                        await expect(productCard, "[E2E_TC_026] At least one Out of Stock product should be displayed in Favorites").toBeVisible();
                        productName = (await productCard.getByRole("link").first().innerText()).trim();
                        expect(productName, "[E2E_TC_026] The selected out-of-stock product name should be captured").not.toBe("");
                        await homePage.addToShoppingCartButton(productCard).click();
                        await expect(shoppingCartPage.dialogMessage(productComparisonData.dialogs.outOfStockMessage), "[E2E_TC_026] The delayed-shipment confirmation message should be displayed").toBeVisible();
                        await shoppingCartPage.selectDialogAction(productComparisonData.dialogs.buttons.ok);
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(productName)), `[E2E_TC_026] A confirmation message should indicate that ${productName} was added to the Shopping Cart`).toBeVisible();
                    }
                );

                let expectedTotal = "";
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);

                await test.step(
                    "Open the Shopping Cart and review the selected product",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_026] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                        await expect(shoppingCartPage.cartProductName(productName), `[E2E_TC_026] ${productName} should be displayed in the Shopping Cart`).toBeVisible();
                        await expect(shoppingCartPage.cartProductQuantity(productName, quantity.displayedText), `[E2E_TC_026] ${productName} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(expectedTotal, "[E2E_TC_026] The Shopping Cart should display a non-empty total").not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(shoppingCartPage.proceedButton, "[E2E_TC_026] The Proceed button should be enabled").toBeEnabled();
                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();
                        await expect(checkoutPage.checkoutHeading, "[E2E_TC_026] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review the product and total at the Checkout Items stage",
                    async () => {
                        await expect(checkoutPage.checkoutProductName(productName), `[E2E_TC_026] Checkout should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.checkoutProductQuantity(productName, quantity.displayedText), `[E2E_TC_026] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                        await expect(checkoutPage.checkoutTotal, "[E2E_TC_026] The Checkout total should match the Shopping Cart total").toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });
                        await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_026] The Invoice Address stage should be displayed after valid Credit Card details").toBeVisible();
                    }
                );

                await test.step(
                    "Complete the address and delivery stages",
                    async () => {
                        await checkoutWorkflowHelper.continueWithSeparateShippingAddress(invoiceAddress, shippingAddress);
                        await expect(checkoutPage.shippingAddressInput, "[E2E_TC_026] The Shipping Address field should display the entered address").toHaveValue(shippingAddress.address);
                        await expect(checkoutPage.shippingCityInput, "[E2E_TC_026] The Shipping City field should display the entered city").toHaveValue(shippingAddress.city);
                        await expect(checkoutPage.shippingZipCodeInput, "[E2E_TC_026] The Shipping ZIP Code field should display the entered ZIP code").toHaveValue(shippingAddress.zipCode);
                        await expect(checkoutPage.shippingCountryInput, "[E2E_TC_026] The Shipping Country field should display the entered country").toHaveValue(shippingAddress.country);
                        await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_026] The Delivery Type stage should be displayed").toBeVisible();
                        await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_026] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_026] The Order Summary should display ${productName}`).toBeVisible();
                        await expect(checkoutPage.summaryProductRow(productName), `[E2E_TC_026] The Order Summary should display quantity ${quantity.displayedText}`).toContainText(quantity.displayedText);
                        await expect(checkoutPage.summaryTotal, "[E2E_TC_026] The final payable amount should match the Shopping Cart total").toHaveText(expectedTotal);
                        await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_026] The Order Summary should display Credit Card as the payment type").toContainText(e2eCheckoutData.paymentType);
                        await expect(checkoutPage.summaryCreditCardSection, "[E2E_TC_026] The Order Summary should display the entered Cardholder's Name").toContainText(creditCard.cardholderName);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_026] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_026] The Order Summary should display the Invoice City").toContainText(invoiceAddress.city);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_026] The Order Summary should display the Invoice ZIP Code").toContainText(invoiceAddress.zipCode);
                        await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_026] The Order Summary should display the Invoice Country").toContainText(invoiceAddress.country);
                        await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_026] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_026] The Order Summary should display the separate Shipping Address").toContainText(shippingAddress.address);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_026] The Order Summary should display the Shipping City").toContainText(shippingAddress.city);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_026] The Order Summary should display the Shipping ZIP Code").toContainText(shippingAddress.zipCode);
                        await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_026] The Order Summary should display the Shipping Country").toContainText(shippingAddress.country);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();
                        await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_026] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();
                        await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_026] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                        await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_026] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                        await expect(orderCompletedPage.confirmationEmailLink, "[E2E_TC_026] The confirmation email information should be displayed").toHaveText(e2eCheckoutData.orderCompletion.confirmationEmail);
                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                        expect(generatedOrderNumber, "[E2E_TC_026] A non-empty order number should be generated").not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();
                        await expect(homePage.welcomeHeading, "[E2E_TC_026] The application home page should be displayed after selecting Return to Shop").toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_026] The active Shopping Cart should be empty after the completed order").toBeVisible();
                    }
                );
            }
        );
              test(
            "E2E_TC_027 - Verify shopper purchases an out-of-stock product found using a partial search term with Credit Card and a separate Shipping Address",
            async ({homePage, productCatalogPage, productListPage, productDetailsPage, catalogSearchPage, productComparisonPage, productFiltersPage, shoppingCartPage, checkoutPage, checkoutWorkflowHelper, orderCompletedPage, comparisonWorkflowHelper, filterWorkflowHelper}) => {
                const product = productComparisonData.products.widescreenDvdPlayer;
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);
                let expectedTotal = "";
                await test.step("Find an out-of-stock product using a partial search term", async () => {
                    const partialSearchTerm = product.name.split(" ").find((term) => term.length > 5) ?? product.name;
                    await catalogSearchPage.enterSearchTerm(partialSearchTerm);
                    await expect(catalogSearchPage.searchResult(product.name), `[E2E_TC_027] Search results should display ${product.name}`).toBeVisible();
                    await catalogSearchPage.selectSearchResult(product.name);
                    await expect(productDetailsPage.productStatus(product.name, product.status), `[E2E_TC_027] ${product.name} should be displayed as ${product.status}`).toBeVisible();
                });
                await test.step(`Add ${product.name} to the Shopping Cart and confirm delayed shipment`, async () => {
                    await productDetailsPage.addProductToCart();
                    await expect(shoppingCartPage.dialogMessage(productComparisonData.dialogs.outOfStockMessage), "[E2E_TC_027] The delayed-shipment confirmation should be displayed").toBeVisible();
                    await shoppingCartPage.selectDialogAction(productComparisonData.dialogs.buttons.ok);
                });

                await test.step("Open the Shopping Cart and review the active cart item", async () => {
                    await shoppingCartPage.openShoppingCart();
                    await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_027] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                    await expect(shoppingCartPage.cartProductName(product.name), `[E2E_TC_027] ${product.name} should be displayed in the Shopping Cart`).toBeVisible();
                    await expect(shoppingCartPage.cartProductQuantity(product.name, quantity.displayedText), `[E2E_TC_027] ${product.name} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                    expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                    expect(expectedTotal, "[E2E_TC_027] The Shopping Cart should display a non-empty total").not.toBe("");
                });
                await test.step("Proceed from the Shopping Cart to Checkout", async () => {
                    await expect(shoppingCartPage.proceedButton, "[E2E_TC_027] The Proceed button should be enabled").toBeEnabled();
                    await shoppingCartPage.selectProceed();
                    await checkoutPage.waitForCheckoutView();
                    await expect(checkoutPage.checkoutHeading, "[E2E_TC_027] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                });
                await test.step("Review the product and total at the Checkout Items stage", async () => {
                    await expect(checkoutPage.checkoutProductName(product.name), `[E2E_TC_027] Checkout should display ${product.name}`).toBeVisible();
                    await expect(checkoutPage.checkoutProductQuantity(product.name, quantity.displayedText), `[E2E_TC_027] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                    await expect(checkoutPage.checkoutTotal, `[E2E_TC_027] Checkout should display the total ${expectedTotal}`).toHaveText(expectedTotal);
                });
                await test.step("Complete the Credit Card checkout details", async () => {
                    await checkoutWorkflowHelper.completeCreditCardDetails({cardholderName: creditCard.cardholderName, cardNumber: creditCard.cardNumber, securityCode: creditCard.securityCode, expirationDate});
                    await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_027] The Invoice Address stage should be displayed").toBeVisible();
                });
                await test.step("Enter the Invoice Address and use a separate Shipping Address", async () => {
                    await checkoutWorkflowHelper.continueWithSeparateShippingAddress(invoiceAddress, shippingAddress);
                    await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_027] The Delivery Type stage should be displayed").toBeVisible();
                    await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_027] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                });
                await test.step("Open and review the Order Summary", async () => {
                    await checkoutWorkflowHelper.openOrderSummary();
                    await expect(checkoutPage.summaryProductRow(product.name), `[E2E_TC_027] The Order Summary should display ${product.name}`).toBeVisible();
                    await expect(checkoutPage.summaryTotal, `[E2E_TC_027] The final payable amount should be ${expectedTotal}`).toHaveText(expectedTotal);
                    await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_027] The Order Summary should display Credit Card").toContainText(e2eCheckoutData.paymentType);
                    await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_027] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                    await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_027] The Order Summary should display the separate Shipping Address").toContainText(shippingAddress.address);
                    await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_027] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                });
                await test.step("Submit the order", async () => {
                    await checkoutPage.submitOrder();
                    await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_027] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                });
                await test.step("Confirm the order submission", async () => {
                    await checkoutPage.confirmOrderSubmission();
                    await orderCompletedPage.waitForOrderCompletedPage();
                    await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_027] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                    await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_027] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                    const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                    const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                    expect(generatedOrderNumber, "[E2E_TC_027] A non-empty order number should be generated").not.toBe("");
                });
                await test.step("Return to the application home page", async () => {
                    await orderCompletedPage.returnToShop();
                    await expect(homePage.welcomeHeading, "[E2E_TC_027] The application home page should be displayed").toBeVisible();
                });
                await test.step("Verify the active Shopping Cart is empty after the completed order", async () => {
                    await shoppingCartPage.openShoppingCart();
                    await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_027] The active Shopping Cart should be empty after the order is completed").toBeVisible();
                });
            }
        );
        test(
            "E2E_TC_028 - Verify shopper compares two products and purchases the out-of-stock product using Credit Card and a separate Shipping Address",
            async ({homePage, productCatalogPage, productListPage, productDetailsPage, catalogSearchPage, productComparisonPage, productFiltersPage, shoppingCartPage, checkoutPage, checkoutWorkflowHelper, orderCompletedPage, comparisonWorkflowHelper, filterWorkflowHelper}) => {
                const product = productComparisonData.products.widescreenDvdPlayer;
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);
                let expectedTotal = "";
                await test.step("Compare an out-of-stock product with an available product", async () => {
                    const availableProduct = productComparisonData.products.portableDvdPlayer;
                    await productCatalogPage.selectCategory(productComparisonData.categories.accessories);
                    await comparisonWorkflowHelper.addProductToComparison(product);
                    await comparisonWorkflowHelper.addProductToComparison(availableProduct);
                    await expect(productComparisonPage.comparisonCard(product.name, product.code), `[E2E_TC_028] ${product.name} should be displayed in Product Comparison`).toBeVisible();
                    await expect(productComparisonPage.comparisonCard(availableProduct.name, availableProduct.code), `[E2E_TC_028] ${availableProduct.name} should be displayed in Product Comparison`).toBeVisible();
                    await expect(productComparisonPage.productStatus(product.name, product.code), `[E2E_TC_028] ${product.name} should remain ${product.status} in comparison`).toHaveText(product.status);
                });
                await test.step(`Add the out-of-stock ${product.name} from Product Comparison`, async () => {
                    await productComparisonPage.addComparedProductToCart(product.name, product.code);
                    await expect(shoppingCartPage.dialogMessage(productComparisonData.dialogs.outOfStockMessage), "[E2E_TC_028] The delayed-shipment confirmation should be displayed").toBeVisible();
                    await shoppingCartPage.selectDialogAction(productComparisonData.dialogs.buttons.ok);
                });

                await test.step("Open the Shopping Cart and review the active cart item", async () => {
                    await shoppingCartPage.openShoppingCart();
                    await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_028] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                    await expect(shoppingCartPage.cartProductName(product.name), `[E2E_TC_028] ${product.name} should be displayed in the Shopping Cart`).toBeVisible();
                    await expect(shoppingCartPage.cartProductQuantity(product.name, quantity.displayedText), `[E2E_TC_028] ${product.name} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                    expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                    expect(expectedTotal, "[E2E_TC_028] The Shopping Cart should display a non-empty total").not.toBe("");
                });
                await test.step("Proceed from the Shopping Cart to Checkout", async () => {
                    await expect(shoppingCartPage.proceedButton, "[E2E_TC_028] The Proceed button should be enabled").toBeEnabled();
                    await shoppingCartPage.selectProceed();
                    await checkoutPage.waitForCheckoutView();
                    await expect(checkoutPage.checkoutHeading, "[E2E_TC_028] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                });
                await test.step("Review the product and total at the Checkout Items stage", async () => {
                    await expect(checkoutPage.checkoutProductName(product.name), `[E2E_TC_028] Checkout should display ${product.name}`).toBeVisible();
                    await expect(checkoutPage.checkoutProductQuantity(product.name, quantity.displayedText), `[E2E_TC_028] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                    await expect(checkoutPage.checkoutTotal, `[E2E_TC_028] Checkout should display the total ${expectedTotal}`).toHaveText(expectedTotal);
                });
                await test.step("Complete the Credit Card checkout details", async () => {
                    await checkoutWorkflowHelper.completeCreditCardDetails({cardholderName: creditCard.cardholderName, cardNumber: creditCard.cardNumber, securityCode: creditCard.securityCode, expirationDate});
                    await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_028] The Invoice Address stage should be displayed").toBeVisible();
                });
                await test.step("Enter the Invoice Address and use a separate Shipping Address", async () => {
                    await checkoutWorkflowHelper.continueWithSeparateShippingAddress(invoiceAddress, shippingAddress);
                    await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_028] The Delivery Type stage should be displayed").toBeVisible();
                    await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_028] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                });
                await test.step("Open and review the Order Summary", async () => {
                    await checkoutWorkflowHelper.openOrderSummary();
                    await expect(checkoutPage.summaryProductRow(product.name), `[E2E_TC_028] The Order Summary should display ${product.name}`).toBeVisible();
                    await expect(checkoutPage.summaryTotal, `[E2E_TC_028] The final payable amount should be ${expectedTotal}`).toHaveText(expectedTotal);
                    await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_028] The Order Summary should display Credit Card").toContainText(e2eCheckoutData.paymentType);
                    await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_028] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                    await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_028] The Order Summary should display the separate Shipping Address").toContainText(shippingAddress.address);
                    await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_028] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                });
                await test.step("Submit the order", async () => {
                    await checkoutPage.submitOrder();
                    await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_028] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                });
                await test.step("Confirm the order submission", async () => {
                    await checkoutPage.confirmOrderSubmission();
                    await orderCompletedPage.waitForOrderCompletedPage();
                    await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_028] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                    await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_028] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                    const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                    const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                    expect(generatedOrderNumber, "[E2E_TC_028] A non-empty order number should be generated").not.toBe("");
                });
                await test.step("Return to the application home page", async () => {
                    await orderCompletedPage.returnToShop();
                    await expect(homePage.welcomeHeading, "[E2E_TC_028] The application home page should be displayed").toBeVisible();
                });
                await test.step("Verify the active Shopping Cart is empty after the completed order", async () => {
                    await shoppingCartPage.openShoppingCart();
                    await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_028] The active Shopping Cart should be empty after the order is completed").toBeVisible();
                });
            }
        );
        test(
            "E2E_TC_029 - Verify shopper purchases a product filtered by Out of Stock availability using Credit Card and a separate Shipping Address",
            async ({homePage, productCatalogPage, productListPage, productDetailsPage, catalogSearchPage, productComparisonPage, productFiltersPage, shoppingCartPage, checkoutPage, checkoutWorkflowHelper, orderCompletedPage, comparisonWorkflowHelper, filterWorkflowHelper}) => {
                const product = productComparisonData.products.widescreenDvdPlayer;
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);
                let expectedTotal = "";
                await test.step("Filter the Accessories category by Out of Stock availability", async () => {
                    await filterWorkflowHelper.openFiltersForCategory(productFiltersData.categories.accessories);
                    await productFiltersPage.openFilterGroup(productFiltersData.groups.availability);
                    await productFiltersPage.selectFilterOption(productFiltersData.availability.outOfStock);
                    await productFiltersPage.applyFilters();
                    const statuses = await productListPage.getDisplayedProductStatuses();
                    expect(statuses.length, "[E2E_TC_029] Out of Stock filtering should return products").toBeGreaterThan(0);
                    statuses.forEach((status) => expect(status, "[E2E_TC_029] Every displayed product should be Out of Stock").toBe(productFiltersData.availability.outOfStock));
                    await expect(productListPage.productRow(product.name), `[E2E_TC_029] ${product.name} should be displayed in the filtered results`).toBeVisible();
                    await productListPage.selectProduct(product.name);
                    await expect(productDetailsPage.productStatus(product.name, product.status), `[E2E_TC_029] ${product.name} should be displayed as ${product.status}`).toBeVisible();
                });
                await test.step(`Add ${product.name} to the Shopping Cart and confirm delayed shipment`, async () => {
                    await productDetailsPage.addProductToCart();
                    await expect(shoppingCartPage.dialogMessage(productComparisonData.dialogs.outOfStockMessage), "[E2E_TC_029] The delayed-shipment confirmation should be displayed").toBeVisible();
                    await shoppingCartPage.selectDialogAction(productComparisonData.dialogs.buttons.ok);
                });

                await test.step("Open the Shopping Cart and review the active cart item", async () => {
                    await shoppingCartPage.openShoppingCart();
                    await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_029] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                    await expect(shoppingCartPage.cartProductName(product.name), `[E2E_TC_029] ${product.name} should be displayed in the Shopping Cart`).toBeVisible();
                    await expect(shoppingCartPage.cartProductQuantity(product.name, quantity.displayedText), `[E2E_TC_029] ${product.name} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                    expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                    expect(expectedTotal, "[E2E_TC_029] The Shopping Cart should display a non-empty total").not.toBe("");
                });
                await test.step("Proceed from the Shopping Cart to Checkout", async () => {
                    await expect(shoppingCartPage.proceedButton, "[E2E_TC_029] The Proceed button should be enabled").toBeEnabled();
                    await shoppingCartPage.selectProceed();
                    await checkoutPage.waitForCheckoutView();
                    await expect(checkoutPage.checkoutHeading, "[E2E_TC_029] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                });
                await test.step("Review the product and total at the Checkout Items stage", async () => {
                    await expect(checkoutPage.checkoutProductName(product.name), `[E2E_TC_029] Checkout should display ${product.name}`).toBeVisible();
                    await expect(checkoutPage.checkoutProductQuantity(product.name, quantity.displayedText), `[E2E_TC_029] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                    await expect(checkoutPage.checkoutTotal, `[E2E_TC_029] Checkout should display the total ${expectedTotal}`).toHaveText(expectedTotal);
                });
                await test.step("Complete the Credit Card checkout details", async () => {
                    await checkoutWorkflowHelper.completeCreditCardDetails({cardholderName: creditCard.cardholderName, cardNumber: creditCard.cardNumber, securityCode: creditCard.securityCode, expirationDate});
                    await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_029] The Invoice Address stage should be displayed").toBeVisible();
                });
                await test.step("Enter the Invoice Address and use a separate Shipping Address", async () => {
                    await checkoutWorkflowHelper.continueWithSeparateShippingAddress(invoiceAddress, shippingAddress);
                    await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_029] The Delivery Type stage should be displayed").toBeVisible();
                    await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_029] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                });
                await test.step("Open and review the Order Summary", async () => {
                    await checkoutWorkflowHelper.openOrderSummary();
                    await expect(checkoutPage.summaryProductRow(product.name), `[E2E_TC_029] The Order Summary should display ${product.name}`).toBeVisible();
                    await expect(checkoutPage.summaryTotal, `[E2E_TC_029] The final payable amount should be ${expectedTotal}`).toHaveText(expectedTotal);
                    await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_029] The Order Summary should display Credit Card").toContainText(e2eCheckoutData.paymentType);
                    await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_029] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                    await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_029] The Order Summary should display the separate Shipping Address").toContainText(shippingAddress.address);
                    await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_029] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                });
                await test.step("Submit the order", async () => {
                    await checkoutPage.submitOrder();
                    await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_029] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                });
                await test.step("Confirm the order submission", async () => {
                    await checkoutPage.confirmOrderSubmission();
                    await orderCompletedPage.waitForOrderCompletedPage();
                    await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_029] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                    await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_029] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                    const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                    const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                    expect(generatedOrderNumber, "[E2E_TC_029] A non-empty order number should be generated").not.toBe("");
                });
                await test.step("Return to the application home page", async () => {
                    await orderCompletedPage.returnToShop();
                    await expect(homePage.welcomeHeading, "[E2E_TC_029] The application home page should be displayed").toBeVisible();
                });
                await test.step("Verify the active Shopping Cart is empty after the completed order", async () => {
                    await shoppingCartPage.openShoppingCart();
                    await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_029] The active Shopping Cart should be empty after the order is completed").toBeVisible();
                });
            }
        );
        test(
            "E2E_TC_030 - Verify shopper purchases an out-of-stock product matching Availability, Price, and Supplier filters using Credit Card and a separate Shipping Address",
            async ({homePage, productCatalogPage, productListPage, productDetailsPage, catalogSearchPage, productComparisonPage, productFiltersPage, shoppingCartPage, checkoutPage, checkoutWorkflowHelper, orderCompletedPage, comparisonWorkflowHelper, filterWorkflowHelper}) => {
                const product = productComparisonData.products.widescreenDvdPlayer;
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);
                let expectedTotal = "";
                await test.step("Filter by Out of Stock availability, Price, and Supplier", async () => {
                    await filterWorkflowHelper.openFiltersForCategory(productFiltersData.categories.accessories);
                    await filterWorkflowHelper.configureAllFilters({availabilityGroup: productFiltersData.groups.availability, availabilityOption: productFiltersData.availability.outOfStock, priceGroup: productFiltersData.groups.price, maximumPrice: productFiltersData.price.selectedMaximum, supplierGroup: productFiltersData.groups.supplier, supplierOption: productFiltersData.suppliers.titanium});
                    const statuses = await productListPage.getDisplayedProductStatuses();
                    const suppliers = await productListPage.getDisplayedProductSuppliers();
                    expect(statuses.length, "[E2E_TC_030] Combined filtering should return products").toBeGreaterThan(0);
                    statuses.forEach((status) => expect(status, "[E2E_TC_030] Every displayed product should be Out of Stock").toBe(productFiltersData.availability.outOfStock));
                    suppliers.forEach((supplier) => expect(supplier, "[E2E_TC_030] Every displayed product should match Titanium").toContain(productFiltersData.suppliers.titanium));
                    await expect(productListPage.productRow(product.name), `[E2E_TC_030] ${product.name} should be displayed in the combined-filtered results`).toBeVisible();
                    await productListPage.selectProduct(product.name);
                    await expect(productDetailsPage.productStatus(product.name, product.status), `[E2E_TC_030] ${product.name} should be displayed as ${product.status}`).toBeVisible();
                });
                await test.step(`Add ${product.name} to the Shopping Cart and confirm delayed shipment`, async () => {
                    await productDetailsPage.addProductToCart();
                    await expect(shoppingCartPage.dialogMessage(productComparisonData.dialogs.outOfStockMessage), "[E2E_TC_030] The delayed-shipment confirmation should be displayed").toBeVisible();
                    await shoppingCartPage.selectDialogAction(productComparisonData.dialogs.buttons.ok);
                });

                await test.step("Open the Shopping Cart and review the active cart item", async () => {
                    await shoppingCartPage.openShoppingCart();
                    await expect(shoppingCartPage.cartPageHeading, "[E2E_TC_030] The Shopping Cart view should be displayed").toHaveText(shoppingCartData.headings.shoppingCart);
                    await expect(shoppingCartPage.cartProductName(product.name), `[E2E_TC_030] ${product.name} should be displayed in the Shopping Cart`).toBeVisible();
                    await expect(shoppingCartPage.cartProductQuantity(product.name, quantity.displayedText), `[E2E_TC_030] ${product.name} should be displayed with quantity ${quantity.displayedText}`).toBeVisible();
                    expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                    expect(expectedTotal, "[E2E_TC_030] The Shopping Cart should display a non-empty total").not.toBe("");
                });
                await test.step("Proceed from the Shopping Cart to Checkout", async () => {
                    await expect(shoppingCartPage.proceedButton, "[E2E_TC_030] The Proceed button should be enabled").toBeEnabled();
                    await shoppingCartPage.selectProceed();
                    await checkoutPage.waitForCheckoutView();
                    await expect(checkoutPage.checkoutHeading, "[E2E_TC_030] The Checkout view should be displayed").toHaveText(shoppingCartData.headings.checkout);
                });
                await test.step("Review the product and total at the Checkout Items stage", async () => {
                    await expect(checkoutPage.checkoutProductName(product.name), `[E2E_TC_030] Checkout should display ${product.name}`).toBeVisible();
                    await expect(checkoutPage.checkoutProductQuantity(product.name, quantity.displayedText), `[E2E_TC_030] Checkout should display quantity ${quantity.displayedText}`).toBeVisible();
                    await expect(checkoutPage.checkoutTotal, `[E2E_TC_030] Checkout should display the total ${expectedTotal}`).toHaveText(expectedTotal);
                });
                await test.step("Complete the Credit Card checkout details", async () => {
                    await checkoutWorkflowHelper.completeCreditCardDetails({cardholderName: creditCard.cardholderName, cardNumber: creditCard.cardNumber, securityCode: creditCard.securityCode, expirationDate});
                    await expect(checkoutPage.invoiceAddressStep, "[E2E_TC_030] The Invoice Address stage should be displayed").toBeVisible();
                });
                await test.step("Enter the Invoice Address and use a separate Shipping Address", async () => {
                    await checkoutWorkflowHelper.continueWithSeparateShippingAddress(invoiceAddress, shippingAddress);
                    await expect(checkoutPage.deliveryTypeStep, "[E2E_TC_030] The Delivery Type stage should be displayed").toBeVisible();
                    await expect(checkoutPage.defaultStandardDeliveryOption, "[E2E_TC_030] Standard should be displayed as the default delivery type").toHaveText(e2eCheckoutData.deliveryType);
                });
                await test.step("Open and review the Order Summary", async () => {
                    await checkoutWorkflowHelper.openOrderSummary();
                    await expect(checkoutPage.summaryProductRow(product.name), `[E2E_TC_030] The Order Summary should display ${product.name}`).toBeVisible();
                    await expect(checkoutPage.summaryTotal, `[E2E_TC_030] The final payable amount should be ${expectedTotal}`).toHaveText(expectedTotal);
                    await expect(checkoutPage.summaryPaymentTypeSection, "[E2E_TC_030] The Order Summary should display Credit Card").toContainText(e2eCheckoutData.paymentType);
                    await expect(checkoutPage.summaryInvoiceAddressSection, "[E2E_TC_030] The Order Summary should display the Invoice Address").toContainText(invoiceAddress.address);
                    await expect(checkoutPage.summaryShippingAddressSection, "[E2E_TC_030] The Order Summary should display the separate Shipping Address").toContainText(shippingAddress.address);
                    await expect(checkoutPage.summaryDeliveryTypeSection, "[E2E_TC_030] The Order Summary should display Standard delivery").toContainText(e2eCheckoutData.deliveryType);
                });
                await test.step("Submit the order", async () => {
                    await checkoutPage.submitOrder();
                    await expect(checkoutPage.orderConfirmationMessage, "[E2E_TC_030] The order-submission confirmation message should be displayed").toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                });
                await test.step("Confirm the order submission", async () => {
                    await checkoutPage.confirmOrderSubmission();
                    await orderCompletedPage.waitForOrderCompletedPage();
                    await expect(orderCompletedPage.orderCompletedText, "[E2E_TC_030] The Order Completed page should be displayed").toHaveText(e2eCheckoutData.orderCompletion.completedText);
                    await expect(orderCompletedPage.thankYouHeading, "[E2E_TC_030] The thank-you message should be displayed").toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);
                    const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                    const generatedOrderNumber = orderNumberDetails.replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "").trim();
                    expect(generatedOrderNumber, "[E2E_TC_030] A non-empty order number should be generated").not.toBe("");
                });
                await test.step("Return to the application home page", async () => {
                    await orderCompletedPage.returnToShop();
                    await expect(homePage.welcomeHeading, "[E2E_TC_030] The application home page should be displayed").toBeVisible();
                });
                await test.step("Verify the active Shopping Cart is empty after the completed order", async () => {
                    await shoppingCartPage.openShoppingCart();
                    await expect(shoppingCartPage.emptyCartMessage, "[E2E_TC_030] The active Shopping Cart should be empty after the order is completed").toBeVisible();
                });
            }
        );
        test(
            "E2E_TC_031 - Verify shopper purchases two available products using Credit Card",
            async ({
                homePage,
                cartWorkflowHelper,
                shoppingCartPage,
                checkoutPage,
                checkoutWorkflowHelper,
                orderCompletedPage,
            }) => {
                const firstProduct =
                    shoppingCartData.products
                        .flatWatchHD41;

                const secondProduct =
                    productComparisonData.products
                        .flatWatch;

                const quantity =
                    shoppingCartData.quantities
                        .one.displayedText;

                const creditCard =
                    e2eCheckoutData.creditCard;

                const expirationDate =
                    generateFutureExpirationDate(
                        creditCard.expirationYearsAhead
                    );

                let expectedTotal = "";

                await test.step(
                    `Add ${firstProduct.name} and ${secondProduct.name} from the Flat Screen TVs category`,
                    async () => {
                        await cartWorkflowHelper
                            .addAvailableProductsFromSameCategory(
                                shoppingCartData.categories
                                    .flatScreenTvs,
                                [
                                    {
                                        name: firstProduct.name,

                                        quantity:
                                            shoppingCartData.quantities
                                                .one.value,

                                        addedToCartMessage:
                                            buildAddedToCartMessage(
                                                firstProduct.name
                                            ),
                                    },
                                    {
                                        name: secondProduct.name,

                                        quantity:
                                            shoppingCartData.quantities
                                                .one.value,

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
                            `[E2E_TC_031] A confirmation message should indicate that ${secondProduct.name} was added without removing ${firstProduct.name}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and review both products",
                    async () => {
                        await shoppingCartPage
                            .openShoppingCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[E2E_TC_031] The Shopping Cart view should be displayed"
                        ).toHaveText(
                            shoppingCartData.headings
                                .shoppingCart
                        );

                        await expect(
                            shoppingCartPage.cartProductRow(
                                firstProduct.name
                            ),
                            `[E2E_TC_031] ${firstProduct.name} should be displayed as a separate Shopping Cart entry`
                        ).toHaveCount(1);

                        await expect(
                            shoppingCartPage
                                .cartProductQuantity(
                                    firstProduct.name,
                                    quantity
                                ),
                            `[E2E_TC_031] ${firstProduct.name} should be displayed with quantity ${quantity}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductRow(
                                secondProduct.name
                            ),
                            `[E2E_TC_031] ${secondProduct.name} should be displayed as a separate Shopping Cart entry`
                        ).toHaveCount(1);

                        await expect(
                            shoppingCartPage
                                .cartProductQuantity(
                                    secondProduct.name,
                                    quantity
                                ),
                            `[E2E_TC_031] ${secondProduct.name} should be displayed with quantity ${quantity}`
                        ).toBeVisible();

                        const displayedProductEntryCount =
                            await shoppingCartPage
                                .cartProductRow(
                                    firstProduct.name
                                )
                                .count() +
                            await shoppingCartPage
                                .cartProductRow(
                                    secondProduct.name
                                )
                                .count();

                        expect(
                            displayedProductEntryCount,
                            "[E2E_TC_031] The Shopping Cart should contain two separate product entries"
                        ).toBe(2);

                        expectedTotal = (
                            await shoppingCartPage
                                .cartTotal
                                .innerText()
                        ).trim();

                        expect(
                            expectedTotal,
                            "[E2E_TC_031] The Shopping Cart should display a non-empty combined total"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await shoppingCartPage
                            .selectProceed();

                        await checkoutPage
                            .waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutHeading,
                            "[E2E_TC_031] The Checkout view should be displayed"
                        ).toHaveText(
                            shoppingCartData.headings.checkout
                        );
                    }
                );

                await test.step(
                    "Review both products at the Checkout Items stage",
                    async () => {
                        await expect(
                            checkoutPage.checkoutProductName(
                                firstProduct.name
                            ),
                            `[E2E_TC_031] Checkout should display ${firstProduct.name}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage
                                .checkoutProductQuantity(
                                    firstProduct.name,
                                    quantity
                                ),
                            `[E2E_TC_031] Checkout should display ${firstProduct.name} with quantity ${quantity}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductName(
                                secondProduct.name
                            ),
                            `[E2E_TC_031] Checkout should display ${secondProduct.name}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage
                                .checkoutProductQuantity(
                                    secondProduct.name,
                                    quantity
                                ),
                            `[E2E_TC_031] Checkout should display ${secondProduct.name} with quantity ${quantity}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_031] Checkout should display the combined Shopping Cart total ${expectedTotal}`
                        ).toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper
                            .completeCreditCardDetails({
                                cardholderName:
                                    creditCard.cardholderName,

                                cardNumber:
                                    creditCard.cardNumber,

                                securityCode:
                                    creditCard.securityCode,

                                expirationDate,
                            });

                        await expect(
                            checkoutPage.invoiceAddressStep,
                            "[E2E_TC_031] The Invoice Address stage should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Use the Invoice Address as the Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper
                            .continueWithInvoiceAddressAsShipping(
                                e2eCheckoutData
                                    .invoiceAddress
                            );

                        await expect(
                            checkoutPage.deliveryTypeStep,
                            "[E2E_TC_031] The Delivery Type stage should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Review the default Standard delivery option",
                    async () => {
                        await expect(
                            checkoutPage
                                .defaultStandardDeliveryOption,
                            "[E2E_TC_031] Standard should be displayed as the default delivery option"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper
                            .openOrderSummary();

                        await expect(
                            checkoutPage.checkoutSummary,
                            "[E2E_TC_031] The Order Summary should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Review both products and the combined total in the Order Summary",
                    async () => {
                        await expect(
                            checkoutPage.checkoutSummary,
                            `[E2E_TC_031] The Order Summary should contain ${firstProduct.name}`
                        ).toContainText(
                            firstProduct.name
                        );

                        await expect(
                            checkoutPage.checkoutSummary,
                            `[E2E_TC_031] The Order Summary should contain ${secondProduct.name}`
                        ).toContainText(
                            secondProduct.name
                        );

                        await expect(
                            checkoutPage.checkoutSummary,
                            `[E2E_TC_031] The Order Summary should display the combined total ${expectedTotal}`
                        ).toContainText(
                            expectedTotal
                        );
                    }
                );

                await test.step(
                    "Submit and confirm the order",
                    async () => {
                        await checkoutPage
                            .submitOrder();

                        await checkoutPage
                            .confirmOrderSubmission();

                        await orderCompletedPage
                            .waitForOrderCompletedPage();
                    }
                );

                await test.step(
                    "Review the Order Completed page",
                    async () => {
                        await expect(
                            orderCompletedPage
                                .orderCompletedText,
                            "[E2E_TC_031] The Order Completed message should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion.completedText
                        );

                        await expect(
                            orderCompletedPage
                                .thankYouHeading,
                            "[E2E_TC_031] The order-completion page should display the thank-you message"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion
                                .thankYouMessage
                        );

                        await expect(
                            orderCompletedPage
                                .orderNumberDetails,
                            "[E2E_TC_031] A non-empty order number should be generated"
                        ).toHaveText(
                            /Your order number:\s*\d+/
                        );

                        await expect(
                            orderCompletedPage
                                .confirmationEmailLink,
                            "[E2E_TC_031] The confirmation email information should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion
                                .confirmationEmail
                        );

                        await expect(
                            orderCompletedPage
                                .returnToShopButton,
                            "[E2E_TC_031] The Return to Shop button should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage
                            .returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_031] The application home page should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the Shopping Cart is empty after completing the order",
                    async () => {
                        await shoppingCartPage
                            .openShoppingCart();

                        await expect(
                            shoppingCartPage.emptyCartMessage,
                            "[E2E_TC_031] The Shopping Cart should be empty after the completed order"
                        ).toBeVisible();
                    }
                );
            }
        );
              test(
            "E2E_TC_032 - Verify shopper purchases two available products from Promoted Items using Credit Card",
            async ({
                homePage,
                productCatalogPage,
                productListPage,
                productDetailsPage,
                catalogSearchPage,
                productComparisonPage,
                productFiltersPage,
                shoppingCartPage,
                checkoutPage,
                checkoutWorkflowHelper,
                orderCompletedPage,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
            }) => {
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const expirationDate = generateFutureExpirationDate(
                    creditCard.expirationYearsAhead
                );

                let firstProductName = "";
                let secondProductName = "";
                let expectedTotal = "";

                await test.step(
                    "Add two available products from Promoted Items",
                    async () => {
                        await expect(homePage.promotedItemsHeading, "[E2E_TC_032] The Promoted Items section should be displayed").toBeVisible();

                        const availableCards = homePage.promotedProductCards.filter({
                            has: homePage.page.getByText(shoppingCartData.products.portableDvdPlayer.status, { exact: true }),
                        });

                        const firstCard = availableCards.nth(0);
                        const secondCard = availableCards.nth(1);
                        await expect(secondCard, "[E2E_TC_032] At least two available Promoted Items should be displayed").toBeVisible();

                        firstProductName = (await firstCard.getByRole("link").first().innerText()).trim();
                        secondProductName = (await secondCard.getByRole("link").first().innerText()).trim();

                        expect(firstProductName, "[E2E_TC_032] The first promoted product name should be captured").not.toBe("");
                        expect(secondProductName, "[E2E_TC_032] The second promoted product name should be captured").not.toBe("");
                        expect(secondProductName, "[E2E_TC_032] The promoted products should be different").not.toBe(firstProductName);

                        await homePage.addToShoppingCartButton(firstCard).click();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(firstProductName)), `[E2E_TC_032] A confirmation message should indicate that ${firstProductName} was added`).toBeVisible();
                        await shoppingCartPage.waitForAddedToCartMessageToClose(buildAddedToCartMessage(firstProductName));

                        await homePage.addToShoppingCartButton(secondCard).click();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(secondProductName)), `[E2E_TC_032] A confirmation message should indicate that ${secondProductName} was added`).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and review both active cart items",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[E2E_TC_032] The Shopping Cart view should be displayed"
                        ).toHaveText(shoppingCartData.headings.shoppingCart);

                        await expect(
                            shoppingCartPage.cartProductName(firstProductName),
                            `[E2E_TC_032] ${firstProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_032] ${firstProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductName(secondProductName),
                            `[E2E_TC_032] ${secondProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_032] ${secondProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        const displayedProducts = await shoppingCartPage.getDisplayedCartProductNames();
                        expect(
                            displayedProducts.length,
                            "[E2E_TC_032] The Shopping Cart should contain two separate product entries"
                        ).toBe(2);

                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(
                            expectedTotal,
                            "[E2E_TC_032] The Shopping Cart should display a non-empty combined total"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(
                            shoppingCartPage.proceedButton,
                            "[E2E_TC_032] The Proceed button should be enabled"
                        ).toBeEnabled();

                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutHeading,
                            "[E2E_TC_032] The Checkout view should be displayed"
                        ).toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review both products and the combined total at the Checkout Items stage",
                    async () => {
                        await expect(
                            checkoutPage.checkoutProductName(firstProductName),
                            `[E2E_TC_032] Checkout should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_032] Checkout should display ${firstProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductName(secondProductName),
                            `[E2E_TC_032] Checkout should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_032] Checkout should display ${secondProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_032] Checkout should display the combined Shopping Cart total ${expectedTotal}`
                        ).toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card checkout details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });

                        await expect(
                            checkoutPage.invoiceAddressStep,
                            "[E2E_TC_032] The Invoice Address stage should be displayed after entering valid Credit Card details"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Enter the Invoice Address and use it as the Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper.continueWithInvoiceAddressAsShipping(invoiceAddress);

                        await expect(
                            checkoutPage.deliveryTypeStep,
                            "[E2E_TC_032] The Delivery Type stage should be displayed"
                        ).toBeVisible();

                        await expect(
                            checkoutPage.defaultStandardDeliveryOption,
                            "[E2E_TC_032] Standard should be displayed as the default delivery type"
                        ).toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();

                        await expect(
                            checkoutPage.summaryProductRow(firstProductName),
                            `[E2E_TC_032] The Order Summary should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryProductRow(secondProductName),
                            `[E2E_TC_032] The Order Summary should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryTotal,
                            `[E2E_TC_032] The final payable amount should be ${expectedTotal}`
                        ).toHaveText(expectedTotal);

                        await expect(
                            checkoutPage.summaryPaymentTypeSection,
                            "[E2E_TC_032] The Order Summary should display Credit Card as the payment type"
                        ).toContainText(e2eCheckoutData.paymentType);

                        await expect(
                            checkoutPage.summaryInvoiceAddressSection,
                            "[E2E_TC_032] The Order Summary should display the Invoice Address"
                        ).toContainText(invoiceAddress.address);

                        await expect(
                            checkoutPage.summaryShippingAddressSection,
                            "[E2E_TC_032] The Shipping Address should be shown as the Invoice Address"
                        ).toContainText(e2eCheckoutData.sameAsInvoiceAddressText);
                        await expect(
                            checkoutPage.summaryDeliveryTypeSection,
                            "[E2E_TC_032] The Order Summary should display Standard delivery"
                        ).toContainText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();

                        await expect(
                            checkoutPage.orderConfirmationMessage,
                            "[E2E_TC_032] The order-submission confirmation message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();

                        await expect(
                            orderCompletedPage.orderCompletedText,
                            "[E2E_TC_032] The Order Completed page should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.completedText);

                        await expect(
                            orderCompletedPage.thankYouHeading,
                            "[E2E_TC_032] The order-completion thank-you message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);

                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails
                            .replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "")
                            .trim();

                        expect(
                            generatedOrderNumber,
                            "[E2E_TC_032] A non-empty order number should be generated"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_032] The application home page should be displayed after selecting Return to Shop"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.emptyCartMessage,
                            "[E2E_TC_032] The active Shopping Cart should be empty after the order is completed"
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_033 - Verify shopper purchases two available products from Recently Viewed Items using Credit Card",
            async ({
                homePage,
                productCatalogPage,
                productListPage,
                productDetailsPage,
                catalogSearchPage,
                productComparisonPage,
                productFiltersPage,
                shoppingCartPage,
                checkoutPage,
                checkoutWorkflowHelper,
                orderCompletedPage,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
            }) => {
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const expirationDate = generateFutureExpirationDate(
                    creditCard.expirationYearsAhead
                );

                let firstProductName = "";
                let secondProductName = "";
                let expectedTotal = "";

                await test.step(
                    "Add two available products from Recently Viewed Items",
                    async () => {
                        await expect(homePage.recentlyViewedItemsHeading, "[E2E_TC_033] The Recently Viewed Items section should be displayed").toBeVisible();

                        const availableCards = homePage.recentlyViewedItemsPanel.locator("div.sapUiRespGrid").filter({
                            has: homePage.page.getByText(shoppingCartData.products.portableDvdPlayer.status, { exact: true }),
                        });
                        const firstCard = availableCards.nth(0);
                        const secondCard = availableCards.nth(1);
                        await expect(secondCard, "[E2E_TC_033] At least two available Recently Viewed products should be displayed").toBeVisible();

                        firstProductName = (await firstCard.getByRole("link").first().innerText()).trim();
                        secondProductName = (await secondCard.getByRole("link").first().innerText()).trim();
                        expect(secondProductName, "[E2E_TC_033] The Recently Viewed products should be different").not.toBe(firstProductName);

                        await homePage.addToShoppingCartButton(firstCard).click();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(firstProductName)), `[E2E_TC_033] A confirmation message should indicate that ${firstProductName} was added`).toBeVisible();
                        await shoppingCartPage.waitForAddedToCartMessageToClose(buildAddedToCartMessage(firstProductName));
                        await homePage.addToShoppingCartButton(secondCard).click();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(secondProductName)), `[E2E_TC_033] A confirmation message should indicate that ${secondProductName} was added`).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and review both active cart items",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[E2E_TC_033] The Shopping Cart view should be displayed"
                        ).toHaveText(shoppingCartData.headings.shoppingCart);

                        await expect(
                            shoppingCartPage.cartProductName(firstProductName),
                            `[E2E_TC_033] ${firstProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_033] ${firstProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductName(secondProductName),
                            `[E2E_TC_033] ${secondProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_033] ${secondProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        const displayedProducts = await shoppingCartPage.getDisplayedCartProductNames();
                        expect(
                            displayedProducts.length,
                            "[E2E_TC_033] The Shopping Cart should contain two separate product entries"
                        ).toBe(2);

                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(
                            expectedTotal,
                            "[E2E_TC_033] The Shopping Cart should display a non-empty combined total"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(
                            shoppingCartPage.proceedButton,
                            "[E2E_TC_033] The Proceed button should be enabled"
                        ).toBeEnabled();

                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutHeading,
                            "[E2E_TC_033] The Checkout view should be displayed"
                        ).toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review both products and the combined total at the Checkout Items stage",
                    async () => {
                        await expect(
                            checkoutPage.checkoutProductName(firstProductName),
                            `[E2E_TC_033] Checkout should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_033] Checkout should display ${firstProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductName(secondProductName),
                            `[E2E_TC_033] Checkout should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_033] Checkout should display ${secondProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_033] Checkout should display the combined Shopping Cart total ${expectedTotal}`
                        ).toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card checkout details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });

                        await expect(
                            checkoutPage.invoiceAddressStep,
                            "[E2E_TC_033] The Invoice Address stage should be displayed after entering valid Credit Card details"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Enter the Invoice Address and use it as the Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper.continueWithInvoiceAddressAsShipping(invoiceAddress);

                        await expect(
                            checkoutPage.deliveryTypeStep,
                            "[E2E_TC_033] The Delivery Type stage should be displayed"
                        ).toBeVisible();

                        await expect(
                            checkoutPage.defaultStandardDeliveryOption,
                            "[E2E_TC_033] Standard should be displayed as the default delivery type"
                        ).toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();

                        await expect(
                            checkoutPage.summaryProductRow(firstProductName),
                            `[E2E_TC_033] The Order Summary should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryProductRow(secondProductName),
                            `[E2E_TC_033] The Order Summary should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryTotal,
                            `[E2E_TC_033] The final payable amount should be ${expectedTotal}`
                        ).toHaveText(expectedTotal);

                        await expect(
                            checkoutPage.summaryPaymentTypeSection,
                            "[E2E_TC_033] The Order Summary should display Credit Card as the payment type"
                        ).toContainText(e2eCheckoutData.paymentType);

                        await expect(
                            checkoutPage.summaryInvoiceAddressSection,
                            "[E2E_TC_033] The Order Summary should display the Invoice Address"
                        ).toContainText(invoiceAddress.address);

                        await expect(
                            checkoutPage.summaryShippingAddressSection,
                            "[E2E_TC_033] The Shipping Address should be shown as the Invoice Address"
                        ).toContainText(e2eCheckoutData.sameAsInvoiceAddressText);
                        await expect(
                            checkoutPage.summaryDeliveryTypeSection,
                            "[E2E_TC_033] The Order Summary should display Standard delivery"
                        ).toContainText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();

                        await expect(
                            checkoutPage.orderConfirmationMessage,
                            "[E2E_TC_033] The order-submission confirmation message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();

                        await expect(
                            orderCompletedPage.orderCompletedText,
                            "[E2E_TC_033] The Order Completed page should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.completedText);

                        await expect(
                            orderCompletedPage.thankYouHeading,
                            "[E2E_TC_033] The order-completion thank-you message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);

                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails
                            .replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "")
                            .trim();

                        expect(
                            generatedOrderNumber,
                            "[E2E_TC_033] A non-empty order number should be generated"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_033] The application home page should be displayed after selecting Return to Shop"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.emptyCartMessage,
                            "[E2E_TC_033] The active Shopping Cart should be empty after the order is completed"
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_034 - Verify shopper purchases two available products from Favorites using Credit Card",
            async ({
                homePage,
                productCatalogPage,
                productListPage,
                productDetailsPage,
                catalogSearchPage,
                productComparisonPage,
                productFiltersPage,
                shoppingCartPage,
                checkoutPage,
                checkoutWorkflowHelper,
                orderCompletedPage,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
            }) => {
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const expirationDate = generateFutureExpirationDate(
                    creditCard.expirationYearsAhead
                );

                let firstProductName = "";
                let secondProductName = "";
                let expectedTotal = "";

                await test.step(
                    "Add two available products from Favorites",
                    async () => {
                        await expect(homePage.favoritesHeading, "[E2E_TC_034] The Favorites section should be displayed").toBeVisible();

                        const availableCards = homePage.favoritesPanel.locator("div.sapUiRespGrid").filter({
                            has: homePage.page.getByText(shoppingCartData.products.portableDvdPlayer.status, { exact: true }),
                        });
                        const firstCard = availableCards.nth(0);
                        const secondCard = availableCards.nth(1);
                        await expect(secondCard, "[E2E_TC_034] At least two available Favorite products should be displayed").toBeVisible();

                        firstProductName = (await firstCard.getByRole("link").first().innerText()).trim();
                        secondProductName = (await secondCard.getByRole("link").first().innerText()).trim();
                        expect(secondProductName, "[E2E_TC_034] The Favorite products should be different").not.toBe(firstProductName);

                        await homePage.addToShoppingCartButton(firstCard).click();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(firstProductName)), `[E2E_TC_034] A confirmation message should indicate that ${firstProductName} was added`).toBeVisible();
                        await shoppingCartPage.waitForAddedToCartMessageToClose(buildAddedToCartMessage(firstProductName));
                        await homePage.addToShoppingCartButton(secondCard).click();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(secondProductName)), `[E2E_TC_034] A confirmation message should indicate that ${secondProductName} was added`).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and review both active cart items",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[E2E_TC_034] The Shopping Cart view should be displayed"
                        ).toHaveText(shoppingCartData.headings.shoppingCart);

                        await expect(
                            shoppingCartPage.cartProductName(firstProductName),
                            `[E2E_TC_034] ${firstProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_034] ${firstProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductName(secondProductName),
                            `[E2E_TC_034] ${secondProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_034] ${secondProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        const displayedProducts = await shoppingCartPage.getDisplayedCartProductNames();
                        expect(
                            displayedProducts.length,
                            "[E2E_TC_034] The Shopping Cart should contain two separate product entries"
                        ).toBe(2);

                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(
                            expectedTotal,
                            "[E2E_TC_034] The Shopping Cart should display a non-empty combined total"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(
                            shoppingCartPage.proceedButton,
                            "[E2E_TC_034] The Proceed button should be enabled"
                        ).toBeEnabled();

                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutHeading,
                            "[E2E_TC_034] The Checkout view should be displayed"
                        ).toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review both products and the combined total at the Checkout Items stage",
                    async () => {
                        await expect(
                            checkoutPage.checkoutProductName(firstProductName),
                            `[E2E_TC_034] Checkout should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_034] Checkout should display ${firstProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductName(secondProductName),
                            `[E2E_TC_034] Checkout should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_034] Checkout should display ${secondProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_034] Checkout should display the combined Shopping Cart total ${expectedTotal}`
                        ).toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card checkout details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });

                        await expect(
                            checkoutPage.invoiceAddressStep,
                            "[E2E_TC_034] The Invoice Address stage should be displayed after entering valid Credit Card details"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Enter the Invoice Address and use it as the Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper.continueWithInvoiceAddressAsShipping(invoiceAddress);

                        await expect(
                            checkoutPage.deliveryTypeStep,
                            "[E2E_TC_034] The Delivery Type stage should be displayed"
                        ).toBeVisible();

                        await expect(
                            checkoutPage.defaultStandardDeliveryOption,
                            "[E2E_TC_034] Standard should be displayed as the default delivery type"
                        ).toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();

                        await expect(
                            checkoutPage.summaryProductRow(firstProductName),
                            `[E2E_TC_034] The Order Summary should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryProductRow(secondProductName),
                            `[E2E_TC_034] The Order Summary should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryTotal,
                            `[E2E_TC_034] The final payable amount should be ${expectedTotal}`
                        ).toHaveText(expectedTotal);

                        await expect(
                            checkoutPage.summaryPaymentTypeSection,
                            "[E2E_TC_034] The Order Summary should display Credit Card as the payment type"
                        ).toContainText(e2eCheckoutData.paymentType);

                        await expect(
                            checkoutPage.summaryInvoiceAddressSection,
                            "[E2E_TC_034] The Order Summary should display the Invoice Address"
                        ).toContainText(invoiceAddress.address);

                        await expect(
                            checkoutPage.summaryShippingAddressSection,
                            "[E2E_TC_034] The Shipping Address should be shown as the Invoice Address"
                        ).toContainText(e2eCheckoutData.sameAsInvoiceAddressText);
                        await expect(
                            checkoutPage.summaryDeliveryTypeSection,
                            "[E2E_TC_034] The Order Summary should display Standard delivery"
                        ).toContainText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();

                        await expect(
                            checkoutPage.orderConfirmationMessage,
                            "[E2E_TC_034] The order-submission confirmation message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();

                        await expect(
                            orderCompletedPage.orderCompletedText,
                            "[E2E_TC_034] The Order Completed page should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.completedText);

                        await expect(
                            orderCompletedPage.thankYouHeading,
                            "[E2E_TC_034] The order-completion thank-you message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);

                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails
                            .replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "")
                            .trim();

                        expect(
                            generatedOrderNumber,
                            "[E2E_TC_034] A non-empty order number should be generated"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_034] The application home page should be displayed after selecting Return to Shop"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.emptyCartMessage,
                            "[E2E_TC_034] The active Shopping Cart should be empty after the order is completed"
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_035 - Verify shopper purchases two available products found using Product Search with Credit Card",
            async ({
                homePage,
                productCatalogPage,
                productListPage,
                productDetailsPage,
                catalogSearchPage,
                productComparisonPage,
                productFiltersPage,
                shoppingCartPage,
                checkoutPage,
                checkoutWorkflowHelper,
                orderCompletedPage,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
            }) => {
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const expirationDate = generateFutureExpirationDate(
                    creditCard.expirationYearsAhead
                );

                let firstProductName = "";
                let secondProductName = "";
                let expectedTotal = "";

                await test.step(
                    "Search for two available products and add each product to the Shopping Cart",
                    async () => {
                        const firstProduct = productComparisonData.products.flatWatch;
                        const secondProduct = productComparisonData.products.flatWatchHd37;
                        firstProductName = firstProduct.name;
                        secondProductName = secondProduct.name;

                        await catalogSearchPage.enterSearchTerm(catalogSearchData.partialTerm);
                        await expect(catalogSearchPage.searchResult(firstProductName), `[E2E_TC_035] Search results should display ${firstProductName}`).toBeVisible();
                        await catalogSearchPage.selectSearchResult(firstProductName);
                        await expect(productDetailsPage.productStatus(firstProductName, firstProduct.status), `[E2E_TC_035] ${firstProductName} should be displayed as ${firstProduct.status}`).toBeVisible();
                        await productDetailsPage.addProductToCart();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(firstProductName)), `[E2E_TC_035] ${firstProductName} should be added to the Shopping Cart`).toBeVisible();
                        await shoppingCartPage.waitForAddedToCartMessageToClose(buildAddedToCartMessage(firstProductName));

                        await catalogSearchPage.returnToSearchResults();
                        await expect(catalogSearchPage.searchResult(secondProductName), `[E2E_TC_035] Search results should display ${secondProductName}`).toBeVisible();
                        await catalogSearchPage.selectSearchResult(secondProductName);
                        await expect(productDetailsPage.productStatus(secondProductName, secondProduct.status), `[E2E_TC_035] ${secondProductName} should be displayed as ${secondProduct.status}`).toBeVisible();
                        await productDetailsPage.addProductToCart();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(secondProductName)), `[E2E_TC_035] ${secondProductName} should be added to the Shopping Cart`).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and review both active cart items",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[E2E_TC_035] The Shopping Cart view should be displayed"
                        ).toHaveText(shoppingCartData.headings.shoppingCart);

                        await expect(
                            shoppingCartPage.cartProductName(firstProductName),
                            `[E2E_TC_035] ${firstProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_035] ${firstProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductName(secondProductName),
                            `[E2E_TC_035] ${secondProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_035] ${secondProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        const displayedProducts = await shoppingCartPage.getDisplayedCartProductNames();
                        expect(
                            displayedProducts.length,
                            "[E2E_TC_035] The Shopping Cart should contain two separate product entries"
                        ).toBe(2);

                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(
                            expectedTotal,
                            "[E2E_TC_035] The Shopping Cart should display a non-empty combined total"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(
                            shoppingCartPage.proceedButton,
                            "[E2E_TC_035] The Proceed button should be enabled"
                        ).toBeEnabled();

                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutHeading,
                            "[E2E_TC_035] The Checkout view should be displayed"
                        ).toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review both products and the combined total at the Checkout Items stage",
                    async () => {
                        await expect(
                            checkoutPage.checkoutProductName(firstProductName),
                            `[E2E_TC_035] Checkout should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_035] Checkout should display ${firstProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductName(secondProductName),
                            `[E2E_TC_035] Checkout should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_035] Checkout should display ${secondProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_035] Checkout should display the combined Shopping Cart total ${expectedTotal}`
                        ).toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card checkout details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });

                        await expect(
                            checkoutPage.invoiceAddressStep,
                            "[E2E_TC_035] The Invoice Address stage should be displayed after entering valid Credit Card details"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Enter the Invoice Address and use it as the Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper.continueWithInvoiceAddressAsShipping(invoiceAddress);

                        await expect(
                            checkoutPage.deliveryTypeStep,
                            "[E2E_TC_035] The Delivery Type stage should be displayed"
                        ).toBeVisible();

                        await expect(
                            checkoutPage.defaultStandardDeliveryOption,
                            "[E2E_TC_035] Standard should be displayed as the default delivery type"
                        ).toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();

                        await expect(
                            checkoutPage.summaryProductRow(firstProductName),
                            `[E2E_TC_035] The Order Summary should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryProductRow(secondProductName),
                            `[E2E_TC_035] The Order Summary should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryTotal,
                            `[E2E_TC_035] The final payable amount should be ${expectedTotal}`
                        ).toHaveText(expectedTotal);

                        await expect(
                            checkoutPage.summaryPaymentTypeSection,
                            "[E2E_TC_035] The Order Summary should display Credit Card as the payment type"
                        ).toContainText(e2eCheckoutData.paymentType);

                        await expect(
                            checkoutPage.summaryInvoiceAddressSection,
                            "[E2E_TC_035] The Order Summary should display the Invoice Address"
                        ).toContainText(invoiceAddress.address);

                        await expect(
                            checkoutPage.summaryShippingAddressSection,
                            "[E2E_TC_035] The Shipping Address should be shown as the Invoice Address"
                        ).toContainText(e2eCheckoutData.sameAsInvoiceAddressText);
                        await expect(
                            checkoutPage.summaryDeliveryTypeSection,
                            "[E2E_TC_035] The Order Summary should display Standard delivery"
                        ).toContainText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();

                        await expect(
                            checkoutPage.orderConfirmationMessage,
                            "[E2E_TC_035] The order-submission confirmation message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();

                        await expect(
                            orderCompletedPage.orderCompletedText,
                            "[E2E_TC_035] The Order Completed page should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.completedText);

                        await expect(
                            orderCompletedPage.thankYouHeading,
                            "[E2E_TC_035] The order-completion thank-you message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);

                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails
                            .replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "")
                            .trim();

                        expect(
                            generatedOrderNumber,
                            "[E2E_TC_035] A non-empty order number should be generated"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_035] The application home page should be displayed after selecting Return to Shop"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.emptyCartMessage,
                            "[E2E_TC_035] The active Shopping Cart should be empty after the order is completed"
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_036 - Verify shopper purchases two compared available products using Credit Card",
            async ({
                homePage,
                productCatalogPage,
                productListPage,
                productDetailsPage,
                catalogSearchPage,
                productComparisonPage,
                productFiltersPage,
                shoppingCartPage,
                checkoutPage,
                checkoutWorkflowHelper,
                orderCompletedPage,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
            }) => {
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const expirationDate = generateFutureExpirationDate(
                    creditCard.expirationYearsAhead
                );

                let firstProductName = "";
                let secondProductName = "";
                let expectedTotal = "";

                await test.step(
                    "Compare two available Flat Screen TVs and add both products to the Shopping Cart",
                    async () => {
                        const firstProduct = productComparisonData.products.flatWatch;
                        const secondProduct = productComparisonData.products.flatWatchHd37;
                        firstProductName = firstProduct.name;
                        secondProductName = secondProduct.name;

                        await productCatalogPage.selectCategory(productComparisonData.categories.flatScreenTvs);
                        await comparisonWorkflowHelper.addProductToComparison(firstProduct);
                        await comparisonWorkflowHelper.addProductToComparison(secondProduct);

                        await expect(productComparisonPage.comparisonCard(firstProduct.name, firstProduct.code), `[E2E_TC_036] ${firstProduct.name} should be displayed in Product Comparison`).toBeVisible();
                        await expect(productComparisonPage.comparisonCard(secondProduct.name, secondProduct.code), `[E2E_TC_036] ${secondProduct.name} should be displayed in Product Comparison`).toBeVisible();

                        await productComparisonPage.addComparedProductToCart(firstProduct.name, firstProduct.code);
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(firstProduct.name)), `[E2E_TC_036] ${firstProduct.name} should be added from Product Comparison`).toBeVisible();
                        await shoppingCartPage.waitForAddedToCartMessageToClose(buildAddedToCartMessage(firstProduct.name));
                        await productComparisonPage.addComparedProductToCart(secondProduct.name, secondProduct.code);
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(secondProduct.name)), `[E2E_TC_036] ${secondProduct.name} should be added from Product Comparison`).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and review both active cart items",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[E2E_TC_036] The Shopping Cart view should be displayed"
                        ).toHaveText(shoppingCartData.headings.shoppingCart);

                        await expect(
                            shoppingCartPage.cartProductName(firstProductName),
                            `[E2E_TC_036] ${firstProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_036] ${firstProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductName(secondProductName),
                            `[E2E_TC_036] ${secondProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_036] ${secondProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        const displayedProducts = await shoppingCartPage.getDisplayedCartProductNames();
                        expect(
                            displayedProducts.length,
                            "[E2E_TC_036] The Shopping Cart should contain two separate product entries"
                        ).toBe(2);

                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(
                            expectedTotal,
                            "[E2E_TC_036] The Shopping Cart should display a non-empty combined total"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(
                            shoppingCartPage.proceedButton,
                            "[E2E_TC_036] The Proceed button should be enabled"
                        ).toBeEnabled();

                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutHeading,
                            "[E2E_TC_036] The Checkout view should be displayed"
                        ).toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review both products and the combined total at the Checkout Items stage",
                    async () => {
                        await expect(
                            checkoutPage.checkoutProductName(firstProductName),
                            `[E2E_TC_036] Checkout should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_036] Checkout should display ${firstProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductName(secondProductName),
                            `[E2E_TC_036] Checkout should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_036] Checkout should display ${secondProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_036] Checkout should display the combined Shopping Cart total ${expectedTotal}`
                        ).toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card checkout details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });

                        await expect(
                            checkoutPage.invoiceAddressStep,
                            "[E2E_TC_036] The Invoice Address stage should be displayed after entering valid Credit Card details"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Enter the Invoice Address and use it as the Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper.continueWithInvoiceAddressAsShipping(invoiceAddress);

                        await expect(
                            checkoutPage.deliveryTypeStep,
                            "[E2E_TC_036] The Delivery Type stage should be displayed"
                        ).toBeVisible();

                        await expect(
                            checkoutPage.defaultStandardDeliveryOption,
                            "[E2E_TC_036] Standard should be displayed as the default delivery type"
                        ).toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();

                        await expect(
                            checkoutPage.summaryProductRow(firstProductName),
                            `[E2E_TC_036] The Order Summary should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryProductRow(secondProductName),
                            `[E2E_TC_036] The Order Summary should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryTotal,
                            `[E2E_TC_036] The final payable amount should be ${expectedTotal}`
                        ).toHaveText(expectedTotal);

                        await expect(
                            checkoutPage.summaryPaymentTypeSection,
                            "[E2E_TC_036] The Order Summary should display Credit Card as the payment type"
                        ).toContainText(e2eCheckoutData.paymentType);

                        await expect(
                            checkoutPage.summaryInvoiceAddressSection,
                            "[E2E_TC_036] The Order Summary should display the Invoice Address"
                        ).toContainText(invoiceAddress.address);

                        await expect(
                            checkoutPage.summaryShippingAddressSection,
                            "[E2E_TC_036] The Shipping Address should be shown as the Invoice Address"
                        ).toContainText(e2eCheckoutData.sameAsInvoiceAddressText);
                        await expect(
                            checkoutPage.summaryDeliveryTypeSection,
                            "[E2E_TC_036] The Order Summary should display Standard delivery"
                        ).toContainText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();

                        await expect(
                            checkoutPage.orderConfirmationMessage,
                            "[E2E_TC_036] The order-submission confirmation message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();

                        await expect(
                            orderCompletedPage.orderCompletedText,
                            "[E2E_TC_036] The Order Completed page should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.completedText);

                        await expect(
                            orderCompletedPage.thankYouHeading,
                            "[E2E_TC_036] The order-completion thank-you message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);

                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails
                            .replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "")
                            .trim();

                        expect(
                            generatedOrderNumber,
                            "[E2E_TC_036] A non-empty order number should be generated"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_036] The application home page should be displayed after selecting Return to Shop"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.emptyCartMessage,
                            "[E2E_TC_036] The active Shopping Cart should be empty after the order is completed"
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_037 - Verify shopper purchases two products filtered by Available status using Credit Card",
            async ({
                homePage,
                productCatalogPage,
                productListPage,
                productDetailsPage,
                catalogSearchPage,
                productComparisonPage,
                productFiltersPage,
                shoppingCartPage,
                checkoutPage,
                checkoutWorkflowHelper,
                orderCompletedPage,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
            }) => {
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const expirationDate = generateFutureExpirationDate(
                    creditCard.expirationYearsAhead
                );

                let firstProductName = "";
                let secondProductName = "";
                let expectedTotal = "";

                await test.step(
                    "Filter the Accessories category by Available status and add two displayed products",
                    async () => {
                        await filterWorkflowHelper.openFiltersForCategory(productFiltersData.categories.accessories);
                        await productFiltersPage.openFilterGroup(productFiltersData.groups.availability);
                        await productFiltersPage.selectFilterOption(productFiltersData.availability.available);
                        await productFiltersPage.applyFilters();

                        const statuses = await productListPage.getDisplayedProductStatuses();
                        expect(statuses.length, "[E2E_TC_037] Available filtering should return products").toBeGreaterThanOrEqual(2);
                        for (const status of statuses) {
                            expect(status, "[E2E_TC_037] Every displayed filtered product should be Available").toBe(productFiltersData.availability.available);
                        }

                        const names = await productListPage.getDisplayedProductNames();
                        firstProductName = names[0];
                        secondProductName = names[1];
                        expect(secondProductName, "[E2E_TC_037] A second available filtered product should be displayed").toBeTruthy();

                        await productListPage.selectProduct(firstProductName);
                        await productDetailsPage.addProductToCart();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(firstProductName)), `[E2E_TC_037] ${firstProductName} should be added from filtered results`).toBeVisible();
                        await shoppingCartPage.waitForAddedToCartMessageToClose(buildAddedToCartMessage(firstProductName));
                        // await productCatalogPage.returnToCategoryList();
                        await productListPage.selectProduct(secondProductName);
                        await productDetailsPage.addProductToCart();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(secondProductName)), `[E2E_TC_037] ${secondProductName} should be added from filtered results`).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and review both active cart items",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[E2E_TC_037] The Shopping Cart view should be displayed"
                        ).toHaveText(shoppingCartData.headings.shoppingCart);

                        await expect(
                            shoppingCartPage.cartProductName(firstProductName),
                            `[E2E_TC_037] ${firstProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_037] ${firstProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductName(secondProductName),
                            `[E2E_TC_037] ${secondProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_037] ${secondProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        const displayedProducts = await shoppingCartPage.getDisplayedCartProductNames();
                        expect(
                            displayedProducts.length,
                            "[E2E_TC_037] The Shopping Cart should contain two separate product entries"
                        ).toBe(2);

                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(
                            expectedTotal,
                            "[E2E_TC_037] The Shopping Cart should display a non-empty combined total"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(
                            shoppingCartPage.proceedButton,
                            "[E2E_TC_037] The Proceed button should be enabled"
                        ).toBeEnabled();

                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutHeading,
                            "[E2E_TC_037] The Checkout view should be displayed"
                        ).toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review both products and the combined total at the Checkout Items stage",
                    async () => {
                        await expect(
                            checkoutPage.checkoutProductName(firstProductName),
                            `[E2E_TC_037] Checkout should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_037] Checkout should display ${firstProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductName(secondProductName),
                            `[E2E_TC_037] Checkout should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_037] Checkout should display ${secondProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_037] Checkout should display the combined Shopping Cart total ${expectedTotal}`
                        ).toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card checkout details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });

                        await expect(
                            checkoutPage.invoiceAddressStep,
                            "[E2E_TC_037] The Invoice Address stage should be displayed after entering valid Credit Card details"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Enter the Invoice Address and use it as the Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper.continueWithInvoiceAddressAsShipping(invoiceAddress);

                        await expect(
                            checkoutPage.deliveryTypeStep,
                            "[E2E_TC_037] The Delivery Type stage should be displayed"
                        ).toBeVisible();

                        await expect(
                            checkoutPage.defaultStandardDeliveryOption,
                            "[E2E_TC_037] Standard should be displayed as the default delivery type"
                        ).toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();

                        await expect(
                            checkoutPage.summaryProductRow(firstProductName),
                            `[E2E_TC_037] The Order Summary should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryProductRow(secondProductName),
                            `[E2E_TC_037] The Order Summary should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryTotal,
                            `[E2E_TC_037] The final payable amount should be ${expectedTotal}`
                        ).toHaveText(expectedTotal);

                        await expect(
                            checkoutPage.summaryPaymentTypeSection,
                            "[E2E_TC_037] The Order Summary should display Credit Card as the payment type"
                        ).toContainText(e2eCheckoutData.paymentType);

                        await expect(
                            checkoutPage.summaryInvoiceAddressSection,
                            "[E2E_TC_037] The Order Summary should display the Invoice Address"
                        ).toContainText(invoiceAddress.address);

                        await expect(
                            checkoutPage.summaryShippingAddressSection,
                            "[E2E_TC_037] The Shipping Address should be shown as the Invoice Address"
                        ).toContainText(e2eCheckoutData.sameAsInvoiceAddressText);
                        await expect(
                            checkoutPage.summaryDeliveryTypeSection,
                            "[E2E_TC_037] The Order Summary should display Standard delivery"
                        ).toContainText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();

                        await expect(
                            checkoutPage.orderConfirmationMessage,
                            "[E2E_TC_037] The order-submission confirmation message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();

                        await expect(
                            orderCompletedPage.orderCompletedText,
                            "[E2E_TC_037] The Order Completed page should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.completedText);

                        await expect(
                            orderCompletedPage.thankYouHeading,
                            "[E2E_TC_037] The order-completion thank-you message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);

                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails
                            .replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "")
                            .trim();

                        expect(
                            generatedOrderNumber,
                            "[E2E_TC_037] A non-empty order number should be generated"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_037] The application home page should be displayed after selecting Return to Shop"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.emptyCartMessage,
                            "[E2E_TC_037] The active Shopping Cart should be empty after the order is completed"
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_038 - Verify shopper purchases two products matching Availability, Price, and Supplier filters using Credit Card",
            async ({
                homePage,
                productCatalogPage,
                productListPage,
                productDetailsPage,
                catalogSearchPage,
                productComparisonPage,
                productFiltersPage,
                shoppingCartPage,
                checkoutPage,
                checkoutWorkflowHelper,
                orderCompletedPage,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
            }) => {
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const expirationDate = generateFutureExpirationDate(
                    creditCard.expirationYearsAhead
                );

                let firstProductName = "";
                let secondProductName = "";
                let expectedTotal = "";

                await test.step(
                    "Apply Availability, Price, and Supplier filters and add two matching products",
                    async () => {
                        await filterWorkflowHelper.openFiltersForCategory(productFiltersData.categories.accessories);
                        await filterWorkflowHelper.configureAllFilters({
                            availabilityGroup: productFiltersData.groups.availability,
                            availabilityOption: productFiltersData.availability.available,
                            priceGroup: productFiltersData.groups.price,
                            maximumPrice: productFiltersData.price.selectedMaximum,
                            supplierGroup: productFiltersData.groups.supplier,
                            supplierOption: productFiltersData.suppliers.titanium,
                        });

                        const names = await productListPage.getDisplayedProductNames();
                        const statuses = await productListPage.getDisplayedProductStatuses();
                        const suppliers = await productListPage.getDisplayedProductSuppliers();
                        expect(names.length, "[E2E_TC_038] Combined filtering should return at least two matching products").toBeGreaterThanOrEqual(2);
                        statuses.forEach((status) => expect(status, "[E2E_TC_038] Every combined-filtered product should be Available").toBe(productFiltersData.availability.available));
                        suppliers.forEach((supplier) => expect(supplier, "[E2E_TC_038] Every combined-filtered product should match the selected supplier").toContain(productFiltersData.suppliers.titanium));

                        firstProductName = names[0];
                        secondProductName = names[1];
                        await productListPage.selectProduct(firstProductName);
                        await productDetailsPage.addProductToCart();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(firstProductName)), `[E2E_TC_038] ${firstProductName} should be added from combined-filtered results`).toBeVisible();
                        await shoppingCartPage.waitForAddedToCartMessageToClose(buildAddedToCartMessage(firstProductName));
                        // await productCatalogPage.returnToCategoryList();
                        await productListPage.selectProduct(secondProductName);
                        await productDetailsPage.addProductToCart();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(secondProductName)), `[E2E_TC_038] ${secondProductName} should be added from combined-filtered results`).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and review both active cart items",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[E2E_TC_038] The Shopping Cart view should be displayed"
                        ).toHaveText(shoppingCartData.headings.shoppingCart);

                        await expect(
                            shoppingCartPage.cartProductName(firstProductName),
                            `[E2E_TC_038] ${firstProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_038] ${firstProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductName(secondProductName),
                            `[E2E_TC_038] ${secondProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_038] ${secondProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        const displayedProducts = await shoppingCartPage.getDisplayedCartProductNames();
                        expect(
                            displayedProducts.length,
                            "[E2E_TC_038] The Shopping Cart should contain two separate product entries"
                        ).toBe(2);

                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(
                            expectedTotal,
                            "[E2E_TC_038] The Shopping Cart should display a non-empty combined total"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(
                            shoppingCartPage.proceedButton,
                            "[E2E_TC_038] The Proceed button should be enabled"
                        ).toBeEnabled();

                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutHeading,
                            "[E2E_TC_038] The Checkout view should be displayed"
                        ).toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review both products and the combined total at the Checkout Items stage",
                    async () => {
                        await expect(
                            checkoutPage.checkoutProductName(firstProductName),
                            `[E2E_TC_038] Checkout should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_038] Checkout should display ${firstProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductName(secondProductName),
                            `[E2E_TC_038] Checkout should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_038] Checkout should display ${secondProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_038] Checkout should display the combined Shopping Cart total ${expectedTotal}`
                        ).toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card checkout details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });

                        await expect(
                            checkoutPage.invoiceAddressStep,
                            "[E2E_TC_038] The Invoice Address stage should be displayed after entering valid Credit Card details"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Enter the Invoice Address and use it as the Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper.continueWithInvoiceAddressAsShipping(invoiceAddress);

                        await expect(
                            checkoutPage.deliveryTypeStep,
                            "[E2E_TC_038] The Delivery Type stage should be displayed"
                        ).toBeVisible();

                        await expect(
                            checkoutPage.defaultStandardDeliveryOption,
                            "[E2E_TC_038] Standard should be displayed as the default delivery type"
                        ).toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();

                        await expect(
                            checkoutPage.summaryProductRow(firstProductName),
                            `[E2E_TC_038] The Order Summary should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryProductRow(secondProductName),
                            `[E2E_TC_038] The Order Summary should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryTotal,
                            `[E2E_TC_038] The final payable amount should be ${expectedTotal}`
                        ).toHaveText(expectedTotal);

                        await expect(
                            checkoutPage.summaryPaymentTypeSection,
                            "[E2E_TC_038] The Order Summary should display Credit Card as the payment type"
                        ).toContainText(e2eCheckoutData.paymentType);

                        await expect(
                            checkoutPage.summaryInvoiceAddressSection,
                            "[E2E_TC_038] The Order Summary should display the Invoice Address"
                        ).toContainText(invoiceAddress.address);

                        await expect(
                            checkoutPage.summaryShippingAddressSection,
                            "[E2E_TC_038] The Shipping Address should be shown as the Invoice Address"
                        ).toContainText(e2eCheckoutData.sameAsInvoiceAddressText);
                        await expect(
                            checkoutPage.summaryDeliveryTypeSection,
                            "[E2E_TC_038] The Order Summary should display Standard delivery"
                        ).toContainText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();

                        await expect(
                            checkoutPage.orderConfirmationMessage,
                            "[E2E_TC_038] The order-submission confirmation message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();

                        await expect(
                            orderCompletedPage.orderCompletedText,
                            "[E2E_TC_038] The Order Completed page should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.completedText);

                        await expect(
                            orderCompletedPage.thankYouHeading,
                            "[E2E_TC_038] The order-completion thank-you message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);

                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails
                            .replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "")
                            .trim();

                        expect(
                            generatedOrderNumber,
                            "[E2E_TC_038] A non-empty order number should be generated"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_038] The application home page should be displayed after selecting Return to Shop"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.emptyCartMessage,
                            "[E2E_TC_038] The active Shopping Cart should be empty after the order is completed"
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_039 - Verify shopper purchases two available products from a category using Credit Card and a separate Shipping Address",
            async ({
                homePage,
                productCatalogPage,
                productListPage,
                productDetailsPage,
                catalogSearchPage,
                productComparisonPage,
                productFiltersPage,
                shoppingCartPage,
                checkoutPage,
                checkoutWorkflowHelper,
                orderCompletedPage,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
            }) => {
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(
                    creditCard.expirationYearsAhead
                );

                let firstProductName = "";
                let secondProductName = "";
                let expectedTotal = "";

                await test.step(
                    "Add two available products from the Flat Screen TVs category",
                    async () => {
                        const firstProduct = shoppingCartData.products.flatWatchHD41;
                        const secondProduct = productComparisonData.products.flatWatch;
                        firstProductName = firstProduct.name;
                        secondProductName = secondProduct.name;

                        await productCatalogPage.selectCategory(shoppingCartData.categories.flatScreenTvs);
                        await productListPage.selectProduct(firstProductName);
                        await expect(productDetailsPage.productStatus(firstProductName, firstProduct.status), `[E2E_TC_039] ${firstProductName} should be displayed as ${firstProduct.status}`).toBeVisible();
                        await productDetailsPage.addProductToCart();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(firstProductName)), `[E2E_TC_039] ${firstProductName} should be added to the Shopping Cart`).toBeVisible();
                        await shoppingCartPage.waitForAddedToCartMessageToClose(buildAddedToCartMessage(firstProductName));
                        // await productCatalogPage.returnToCategoryList();
                        await productListPage.selectProduct(secondProductName);
                        await expect(productDetailsPage.productStatus(secondProductName, secondProduct.status), `[E2E_TC_039] ${secondProductName} should be displayed as ${secondProduct.status}`).toBeVisible();
                        await productDetailsPage.addProductToCart();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(secondProductName)), `[E2E_TC_039] ${secondProductName} should be added to the Shopping Cart`).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and review both active cart items",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[E2E_TC_039] The Shopping Cart view should be displayed"
                        ).toHaveText(shoppingCartData.headings.shoppingCart);

                        await expect(
                            shoppingCartPage.cartProductName(firstProductName),
                            `[E2E_TC_039] ${firstProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_039] ${firstProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductName(secondProductName),
                            `[E2E_TC_039] ${secondProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_039] ${secondProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        const displayedProducts = await shoppingCartPage.getDisplayedCartProductNames();
                        expect(
                            displayedProducts.length,
                            "[E2E_TC_039] The Shopping Cart should contain two separate product entries"
                        ).toBe(2);

                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(
                            expectedTotal,
                            "[E2E_TC_039] The Shopping Cart should display a non-empty combined total"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(
                            shoppingCartPage.proceedButton,
                            "[E2E_TC_039] The Proceed button should be enabled"
                        ).toBeEnabled();

                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutHeading,
                            "[E2E_TC_039] The Checkout view should be displayed"
                        ).toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review both products and the combined total at the Checkout Items stage",
                    async () => {
                        await expect(
                            checkoutPage.checkoutProductName(firstProductName),
                            `[E2E_TC_039] Checkout should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_039] Checkout should display ${firstProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductName(secondProductName),
                            `[E2E_TC_039] Checkout should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_039] Checkout should display ${secondProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_039] Checkout should display the combined Shopping Cart total ${expectedTotal}`
                        ).toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card checkout details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });

                        await expect(
                            checkoutPage.invoiceAddressStep,
                            "[E2E_TC_039] The Invoice Address stage should be displayed after entering valid Credit Card details"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Enter the Invoice Address and use a separate Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper.continueWithSeparateShippingAddress(
                            invoiceAddress,
                            shippingAddress
                        );

                        await expect(
                            checkoutPage.deliveryTypeStep,
                            "[E2E_TC_039] The Delivery Type stage should be displayed after entering the separate Shipping Address"
                        ).toBeVisible();

                        await expect(
                            checkoutPage.defaultStandardDeliveryOption,
                            "[E2E_TC_039] Standard should be displayed as the default delivery type"
                        ).toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();

                        await expect(
                            checkoutPage.summaryProductRow(firstProductName),
                            `[E2E_TC_039] The Order Summary should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryProductRow(secondProductName),
                            `[E2E_TC_039] The Order Summary should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryTotal,
                            `[E2E_TC_039] The final payable amount should be ${expectedTotal}`
                        ).toHaveText(expectedTotal);

                        await expect(
                            checkoutPage.summaryPaymentTypeSection,
                            "[E2E_TC_039] The Order Summary should display Credit Card as the payment type"
                        ).toContainText(e2eCheckoutData.paymentType);

                        await expect(
                            checkoutPage.summaryInvoiceAddressSection,
                            "[E2E_TC_039] The Order Summary should display the Invoice Address"
                        ).toContainText(invoiceAddress.address);

                        await expect(
                            checkoutPage.summaryShippingAddressSection,
                            "[E2E_TC_039] The Order Summary should display the separate Shipping Address"
                        ).toContainText(shippingAddress.address);
                        await expect(
                            checkoutPage.summaryDeliveryTypeSection,
                            "[E2E_TC_039] The Order Summary should display Standard delivery"
                        ).toContainText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();

                        await expect(
                            checkoutPage.orderConfirmationMessage,
                            "[E2E_TC_039] The order-submission confirmation message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();

                        await expect(
                            orderCompletedPage.orderCompletedText,
                            "[E2E_TC_039] The Order Completed page should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.completedText);

                        await expect(
                            orderCompletedPage.thankYouHeading,
                            "[E2E_TC_039] The order-completion thank-you message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);

                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails
                            .replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "")
                            .trim();

                        expect(
                            generatedOrderNumber,
                            "[E2E_TC_039] A non-empty order number should be generated"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_039] The application home page should be displayed after selecting Return to Shop"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.emptyCartMessage,
                            "[E2E_TC_039] The active Shopping Cart should be empty after the order is completed"
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_040 - Verify shopper purchases two available products from Promoted Items using Credit Card and a separate Shipping Address",
            async ({
                homePage,
                productCatalogPage,
                productListPage,
                productDetailsPage,
                catalogSearchPage,
                productComparisonPage,
                productFiltersPage,
                shoppingCartPage,
                checkoutPage,
                checkoutWorkflowHelper,
                orderCompletedPage,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
            }) => {
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(
                    creditCard.expirationYearsAhead
                );

                let firstProductName = "";
                let secondProductName = "";
                let expectedTotal = "";

                await test.step(
                    "Add two available products from Promoted Items",
                    async () => {
                        await expect(homePage.promotedItemsHeading, "[E2E_TC_040] The Promoted Items section should be displayed").toBeVisible();

                        const availableCards = homePage.promotedProductCards.filter({
                            has: homePage.page.getByText(shoppingCartData.products.portableDvdPlayer.status, { exact: true }),
                        });

                        const firstCard = availableCards.nth(0);
                        const secondCard = availableCards.nth(1);
                        await expect(secondCard, "[E2E_TC_040] At least two available Promoted Items should be displayed").toBeVisible();

                        firstProductName = (await firstCard.getByRole("link").first().innerText()).trim();
                        secondProductName = (await secondCard.getByRole("link").first().innerText()).trim();

                        expect(firstProductName, "[E2E_TC_040] The first promoted product name should be captured").not.toBe("");
                        expect(secondProductName, "[E2E_TC_040] The second promoted product name should be captured").not.toBe("");
                        expect(secondProductName, "[E2E_TC_040] The promoted products should be different").not.toBe(firstProductName);

                        await homePage.addToShoppingCartButton(firstCard).click();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(firstProductName)), `[E2E_TC_040] A confirmation message should indicate that ${firstProductName} was added`).toBeVisible();
                        await shoppingCartPage.waitForAddedToCartMessageToClose(buildAddedToCartMessage(firstProductName));

                        await homePage.addToShoppingCartButton(secondCard).click();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(secondProductName)), `[E2E_TC_040] A confirmation message should indicate that ${secondProductName} was added`).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and review both active cart items",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[E2E_TC_040] The Shopping Cart view should be displayed"
                        ).toHaveText(shoppingCartData.headings.shoppingCart);

                        await expect(
                            shoppingCartPage.cartProductName(firstProductName),
                            `[E2E_TC_040] ${firstProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_040] ${firstProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductName(secondProductName),
                            `[E2E_TC_040] ${secondProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_040] ${secondProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        const displayedProducts = await shoppingCartPage.getDisplayedCartProductNames();
                        expect(
                            displayedProducts.length,
                            "[E2E_TC_040] The Shopping Cart should contain two separate product entries"
                        ).toBe(2);

                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(
                            expectedTotal,
                            "[E2E_TC_040] The Shopping Cart should display a non-empty combined total"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(
                            shoppingCartPage.proceedButton,
                            "[E2E_TC_040] The Proceed button should be enabled"
                        ).toBeEnabled();

                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutHeading,
                            "[E2E_TC_040] The Checkout view should be displayed"
                        ).toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review both products and the combined total at the Checkout Items stage",
                    async () => {
                        await expect(
                            checkoutPage.checkoutProductName(firstProductName),
                            `[E2E_TC_040] Checkout should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_040] Checkout should display ${firstProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductName(secondProductName),
                            `[E2E_TC_040] Checkout should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_040] Checkout should display ${secondProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_040] Checkout should display the combined Shopping Cart total ${expectedTotal}`
                        ).toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card checkout details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });

                        await expect(
                            checkoutPage.invoiceAddressStep,
                            "[E2E_TC_040] The Invoice Address stage should be displayed after entering valid Credit Card details"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Enter the Invoice Address and use a separate Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper.continueWithSeparateShippingAddress(
                            invoiceAddress,
                            shippingAddress
                        );

                        await expect(
                            checkoutPage.deliveryTypeStep,
                            "[E2E_TC_040] The Delivery Type stage should be displayed after entering the separate Shipping Address"
                        ).toBeVisible();

                        await expect(
                            checkoutPage.defaultStandardDeliveryOption,
                            "[E2E_TC_040] Standard should be displayed as the default delivery type"
                        ).toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();

                        await expect(
                            checkoutPage.summaryProductRow(firstProductName),
                            `[E2E_TC_040] The Order Summary should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryProductRow(secondProductName),
                            `[E2E_TC_040] The Order Summary should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryTotal,
                            `[E2E_TC_040] The final payable amount should be ${expectedTotal}`
                        ).toHaveText(expectedTotal);

                        await expect(
                            checkoutPage.summaryPaymentTypeSection,
                            "[E2E_TC_040] The Order Summary should display Credit Card as the payment type"
                        ).toContainText(e2eCheckoutData.paymentType);

                        await expect(
                            checkoutPage.summaryInvoiceAddressSection,
                            "[E2E_TC_040] The Order Summary should display the Invoice Address"
                        ).toContainText(invoiceAddress.address);

                        await expect(
                            checkoutPage.summaryShippingAddressSection,
                            "[E2E_TC_040] The Order Summary should display the separate Shipping Address"
                        ).toContainText(shippingAddress.address);
                        await expect(
                            checkoutPage.summaryDeliveryTypeSection,
                            "[E2E_TC_040] The Order Summary should display Standard delivery"
                        ).toContainText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();

                        await expect(
                            checkoutPage.orderConfirmationMessage,
                            "[E2E_TC_040] The order-submission confirmation message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();

                        await expect(
                            orderCompletedPage.orderCompletedText,
                            "[E2E_TC_040] The Order Completed page should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.completedText);

                        await expect(
                            orderCompletedPage.thankYouHeading,
                            "[E2E_TC_040] The order-completion thank-you message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);

                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails
                            .replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "")
                            .trim();

                        expect(
                            generatedOrderNumber,
                            "[E2E_TC_040] A non-empty order number should be generated"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_040] The application home page should be displayed after selecting Return to Shop"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.emptyCartMessage,
                            "[E2E_TC_040] The active Shopping Cart should be empty after the order is completed"
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_041 - Verify shopper purchases two available products from Recently Viewed Items using Credit Card and a separate Shipping Address",
            async ({
                homePage,
                productCatalogPage,
                productListPage,
                productDetailsPage,
                catalogSearchPage,
                productComparisonPage,
                productFiltersPage,
                shoppingCartPage,
                checkoutPage,
                checkoutWorkflowHelper,
                orderCompletedPage,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
            }) => {
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(
                    creditCard.expirationYearsAhead
                );

                let firstProductName = "";
                let secondProductName = "";
                let expectedTotal = "";

                await test.step(
                    "Add two available products from Recently Viewed Items",
                    async () => {
                        await expect(homePage.recentlyViewedItemsHeading, "[E2E_TC_041] The Recently Viewed Items section should be displayed").toBeVisible();

                        const availableCards = homePage.recentlyViewedItemsPanel.locator("div.sapUiRespGrid").filter({
                            has: homePage.page.getByText(shoppingCartData.products.portableDvdPlayer.status, { exact: true }),
                        });
                        const firstCard = availableCards.nth(0);
                        const secondCard = availableCards.nth(1);
                        await expect(secondCard, "[E2E_TC_041] At least two available Recently Viewed products should be displayed").toBeVisible();

                        firstProductName = (await firstCard.getByRole("link").first().innerText()).trim();
                        secondProductName = (await secondCard.getByRole("link").first().innerText()).trim();
                        expect(secondProductName, "[E2E_TC_041] The Recently Viewed products should be different").not.toBe(firstProductName);

                        await homePage.addToShoppingCartButton(firstCard).click();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(firstProductName)), `[E2E_TC_041] A confirmation message should indicate that ${firstProductName} was added`).toBeVisible();
                        await shoppingCartPage.waitForAddedToCartMessageToClose(buildAddedToCartMessage(firstProductName));
                        await homePage.addToShoppingCartButton(secondCard).click();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(secondProductName)), `[E2E_TC_041] A confirmation message should indicate that ${secondProductName} was added`).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and review both active cart items",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[E2E_TC_041] The Shopping Cart view should be displayed"
                        ).toHaveText(shoppingCartData.headings.shoppingCart);

                        await expect(
                            shoppingCartPage.cartProductName(firstProductName),
                            `[E2E_TC_041] ${firstProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_041] ${firstProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductName(secondProductName),
                            `[E2E_TC_041] ${secondProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_041] ${secondProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        const displayedProducts = await shoppingCartPage.getDisplayedCartProductNames();
                        expect(
                            displayedProducts.length,
                            "[E2E_TC_041] The Shopping Cart should contain two separate product entries"
                        ).toBe(2);

                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(
                            expectedTotal,
                            "[E2E_TC_041] The Shopping Cart should display a non-empty combined total"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(
                            shoppingCartPage.proceedButton,
                            "[E2E_TC_041] The Proceed button should be enabled"
                        ).toBeEnabled();

                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutHeading,
                            "[E2E_TC_041] The Checkout view should be displayed"
                        ).toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review both products and the combined total at the Checkout Items stage",
                    async () => {
                        await expect(
                            checkoutPage.checkoutProductName(firstProductName),
                            `[E2E_TC_041] Checkout should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_041] Checkout should display ${firstProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductName(secondProductName),
                            `[E2E_TC_041] Checkout should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_041] Checkout should display ${secondProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_041] Checkout should display the combined Shopping Cart total ${expectedTotal}`
                        ).toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card checkout details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });

                        await expect(
                            checkoutPage.invoiceAddressStep,
                            "[E2E_TC_041] The Invoice Address stage should be displayed after entering valid Credit Card details"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Enter the Invoice Address and use a separate Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper.continueWithSeparateShippingAddress(
                            invoiceAddress,
                            shippingAddress
                        );

                        await expect(
                            checkoutPage.deliveryTypeStep,
                            "[E2E_TC_041] The Delivery Type stage should be displayed after entering the separate Shipping Address"
                        ).toBeVisible();

                        await expect(
                            checkoutPage.defaultStandardDeliveryOption,
                            "[E2E_TC_041] Standard should be displayed as the default delivery type"
                        ).toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();

                        await expect(
                            checkoutPage.summaryProductRow(firstProductName),
                            `[E2E_TC_041] The Order Summary should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryProductRow(secondProductName),
                            `[E2E_TC_041] The Order Summary should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryTotal,
                            `[E2E_TC_041] The final payable amount should be ${expectedTotal}`
                        ).toHaveText(expectedTotal);

                        await expect(
                            checkoutPage.summaryPaymentTypeSection,
                            "[E2E_TC_041] The Order Summary should display Credit Card as the payment type"
                        ).toContainText(e2eCheckoutData.paymentType);

                        await expect(
                            checkoutPage.summaryInvoiceAddressSection,
                            "[E2E_TC_041] The Order Summary should display the Invoice Address"
                        ).toContainText(invoiceAddress.address);

                        await expect(
                            checkoutPage.summaryShippingAddressSection,
                            "[E2E_TC_041] The Order Summary should display the separate Shipping Address"
                        ).toContainText(shippingAddress.address);
                        await expect(
                            checkoutPage.summaryDeliveryTypeSection,
                            "[E2E_TC_041] The Order Summary should display Standard delivery"
                        ).toContainText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();

                        await expect(
                            checkoutPage.orderConfirmationMessage,
                            "[E2E_TC_041] The order-submission confirmation message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();

                        await expect(
                            orderCompletedPage.orderCompletedText,
                            "[E2E_TC_041] The Order Completed page should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.completedText);

                        await expect(
                            orderCompletedPage.thankYouHeading,
                            "[E2E_TC_041] The order-completion thank-you message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);

                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails
                            .replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "")
                            .trim();

                        expect(
                            generatedOrderNumber,
                            "[E2E_TC_041] A non-empty order number should be generated"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_041] The application home page should be displayed after selecting Return to Shop"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.emptyCartMessage,
                            "[E2E_TC_041] The active Shopping Cart should be empty after the order is completed"
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_042 - Verify shopper purchases two available products from Favorites using Credit Card and a separate Shipping Address",
            async ({
                homePage,
                productCatalogPage,
                productListPage,
                productDetailsPage,
                catalogSearchPage,
                productComparisonPage,
                productFiltersPage,
                shoppingCartPage,
                checkoutPage,
                checkoutWorkflowHelper,
                orderCompletedPage,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
            }) => {
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(
                    creditCard.expirationYearsAhead
                );

                let firstProductName = "";
                let secondProductName = "";
                let expectedTotal = "";

                await test.step(
                    "Add two available products from Favorites",
                    async () => {
                        await expect(homePage.favoritesHeading, "[E2E_TC_042] The Favorites section should be displayed").toBeVisible();

                        const availableCards = homePage.favoritesPanel.locator("div.sapUiRespGrid").filter({
                            has: homePage.page.getByText(shoppingCartData.products.portableDvdPlayer.status, { exact: true }),
                        });
                        const firstCard = availableCards.nth(0);
                        const secondCard = availableCards.nth(1);
                        await expect(secondCard, "[E2E_TC_042] At least two available Favorite products should be displayed").toBeVisible();

                        firstProductName = (await firstCard.getByRole("link").first().innerText()).trim();
                        secondProductName = (await secondCard.getByRole("link").first().innerText()).trim();
                        expect(secondProductName, "[E2E_TC_042] The Favorite products should be different").not.toBe(firstProductName);

                        await homePage.addToShoppingCartButton(firstCard).click();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(firstProductName)), `[E2E_TC_042] A confirmation message should indicate that ${firstProductName} was added`).toBeVisible();
                        await shoppingCartPage.waitForAddedToCartMessageToClose(buildAddedToCartMessage(firstProductName));
                        await homePage.addToShoppingCartButton(secondCard).click();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(secondProductName)), `[E2E_TC_042] A confirmation message should indicate that ${secondProductName} was added`).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and review both active cart items",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[E2E_TC_042] The Shopping Cart view should be displayed"
                        ).toHaveText(shoppingCartData.headings.shoppingCart);

                        await expect(
                            shoppingCartPage.cartProductName(firstProductName),
                            `[E2E_TC_042] ${firstProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_042] ${firstProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductName(secondProductName),
                            `[E2E_TC_042] ${secondProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_042] ${secondProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        const displayedProducts = await shoppingCartPage.getDisplayedCartProductNames();
                        expect(
                            displayedProducts.length,
                            "[E2E_TC_042] The Shopping Cart should contain two separate product entries"
                        ).toBe(2);

                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(
                            expectedTotal,
                            "[E2E_TC_042] The Shopping Cart should display a non-empty combined total"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(
                            shoppingCartPage.proceedButton,
                            "[E2E_TC_042] The Proceed button should be enabled"
                        ).toBeEnabled();

                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutHeading,
                            "[E2E_TC_042] The Checkout view should be displayed"
                        ).toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review both products and the combined total at the Checkout Items stage",
                    async () => {
                        await expect(
                            checkoutPage.checkoutProductName(firstProductName),
                            `[E2E_TC_042] Checkout should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_042] Checkout should display ${firstProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductName(secondProductName),
                            `[E2E_TC_042] Checkout should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_042] Checkout should display ${secondProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_042] Checkout should display the combined Shopping Cart total ${expectedTotal}`
                        ).toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card checkout details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });

                        await expect(
                            checkoutPage.invoiceAddressStep,
                            "[E2E_TC_042] The Invoice Address stage should be displayed after entering valid Credit Card details"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Enter the Invoice Address and use a separate Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper.continueWithSeparateShippingAddress(
                            invoiceAddress,
                            shippingAddress
                        );

                        await expect(
                            checkoutPage.deliveryTypeStep,
                            "[E2E_TC_042] The Delivery Type stage should be displayed after entering the separate Shipping Address"
                        ).toBeVisible();

                        await expect(
                            checkoutPage.defaultStandardDeliveryOption,
                            "[E2E_TC_042] Standard should be displayed as the default delivery type"
                        ).toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();

                        await expect(
                            checkoutPage.summaryProductRow(firstProductName),
                            `[E2E_TC_042] The Order Summary should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryProductRow(secondProductName),
                            `[E2E_TC_042] The Order Summary should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryTotal,
                            `[E2E_TC_042] The final payable amount should be ${expectedTotal}`
                        ).toHaveText(expectedTotal);

                        await expect(
                            checkoutPage.summaryPaymentTypeSection,
                            "[E2E_TC_042] The Order Summary should display Credit Card as the payment type"
                        ).toContainText(e2eCheckoutData.paymentType);

                        await expect(
                            checkoutPage.summaryInvoiceAddressSection,
                            "[E2E_TC_042] The Order Summary should display the Invoice Address"
                        ).toContainText(invoiceAddress.address);

                        await expect(
                            checkoutPage.summaryShippingAddressSection,
                            "[E2E_TC_042] The Order Summary should display the separate Shipping Address"
                        ).toContainText(shippingAddress.address);
                        await expect(
                            checkoutPage.summaryDeliveryTypeSection,
                            "[E2E_TC_042] The Order Summary should display Standard delivery"
                        ).toContainText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();

                        await expect(
                            checkoutPage.orderConfirmationMessage,
                            "[E2E_TC_042] The order-submission confirmation message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();

                        await expect(
                            orderCompletedPage.orderCompletedText,
                            "[E2E_TC_042] The Order Completed page should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.completedText);

                        await expect(
                            orderCompletedPage.thankYouHeading,
                            "[E2E_TC_042] The order-completion thank-you message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);

                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails
                            .replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "")
                            .trim();

                        expect(
                            generatedOrderNumber,
                            "[E2E_TC_042] A non-empty order number should be generated"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_042] The application home page should be displayed after selecting Return to Shop"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.emptyCartMessage,
                            "[E2E_TC_042] The active Shopping Cart should be empty after the order is completed"
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_043 - Verify shopper purchases two available products found using Product Search with Credit Card and a separate Shipping Address",
            async ({
                homePage,
                productCatalogPage,
                productListPage,
                productDetailsPage,
                catalogSearchPage,
                productComparisonPage,
                productFiltersPage,
                shoppingCartPage,
                checkoutPage,
                checkoutWorkflowHelper,
                orderCompletedPage,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
            }) => {
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(
                    creditCard.expirationYearsAhead
                );

                let firstProductName = "";
                let secondProductName = "";
                let expectedTotal = "";

                await test.step(
                    "Search for two available products and add each product to the Shopping Cart",
                    async () => {
                        const firstProduct = productComparisonData.products.flatWatch;
                        const secondProduct = productComparisonData.products.flatWatchHd37;
                        firstProductName = firstProduct.name;
                        secondProductName = secondProduct.name;

                        await catalogSearchPage.enterSearchTerm(catalogSearchData.partialTerm);
                        await expect(catalogSearchPage.searchResult(firstProductName), `[E2E_TC_043] Search results should display ${firstProductName}`).toBeVisible();
                        await catalogSearchPage.selectSearchResult(firstProductName);
                        await expect(productDetailsPage.productStatus(firstProductName, firstProduct.status), `[E2E_TC_043] ${firstProductName} should be displayed as ${firstProduct.status}`).toBeVisible();
                        await productDetailsPage.addProductToCart();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(firstProductName)), `[E2E_TC_043] ${firstProductName} should be added to the Shopping Cart`).toBeVisible();
                        await shoppingCartPage.waitForAddedToCartMessageToClose(buildAddedToCartMessage(firstProductName));

                        await catalogSearchPage.returnToSearchResults();
                        await expect(catalogSearchPage.searchResult(secondProductName), `[E2E_TC_043] Search results should display ${secondProductName}`).toBeVisible();
                        await catalogSearchPage.selectSearchResult(secondProductName);
                        await expect(productDetailsPage.productStatus(secondProductName, secondProduct.status), `[E2E_TC_043] ${secondProductName} should be displayed as ${secondProduct.status}`).toBeVisible();
                        await productDetailsPage.addProductToCart();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(secondProductName)), `[E2E_TC_043] ${secondProductName} should be added to the Shopping Cart`).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and review both active cart items",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[E2E_TC_043] The Shopping Cart view should be displayed"
                        ).toHaveText(shoppingCartData.headings.shoppingCart);

                        await expect(
                            shoppingCartPage.cartProductName(firstProductName),
                            `[E2E_TC_043] ${firstProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_043] ${firstProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductName(secondProductName),
                            `[E2E_TC_043] ${secondProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_043] ${secondProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        const displayedProducts = await shoppingCartPage.getDisplayedCartProductNames();
                        expect(
                            displayedProducts.length,
                            "[E2E_TC_043] The Shopping Cart should contain two separate product entries"
                        ).toBe(2);

                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(
                            expectedTotal,
                            "[E2E_TC_043] The Shopping Cart should display a non-empty combined total"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(
                            shoppingCartPage.proceedButton,
                            "[E2E_TC_043] The Proceed button should be enabled"
                        ).toBeEnabled();

                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutHeading,
                            "[E2E_TC_043] The Checkout view should be displayed"
                        ).toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review both products and the combined total at the Checkout Items stage",
                    async () => {
                        await expect(
                            checkoutPage.checkoutProductName(firstProductName),
                            `[E2E_TC_043] Checkout should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_043] Checkout should display ${firstProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductName(secondProductName),
                            `[E2E_TC_043] Checkout should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_043] Checkout should display ${secondProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_043] Checkout should display the combined Shopping Cart total ${expectedTotal}`
                        ).toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card checkout details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });

                        await expect(
                            checkoutPage.invoiceAddressStep,
                            "[E2E_TC_043] The Invoice Address stage should be displayed after entering valid Credit Card details"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Enter the Invoice Address and use a separate Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper.continueWithSeparateShippingAddress(
                            invoiceAddress,
                            shippingAddress
                        );

                        await expect(
                            checkoutPage.deliveryTypeStep,
                            "[E2E_TC_043] The Delivery Type stage should be displayed after entering the separate Shipping Address"
                        ).toBeVisible();

                        await expect(
                            checkoutPage.defaultStandardDeliveryOption,
                            "[E2E_TC_043] Standard should be displayed as the default delivery type"
                        ).toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();

                        await expect(
                            checkoutPage.summaryProductRow(firstProductName),
                            `[E2E_TC_043] The Order Summary should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryProductRow(secondProductName),
                            `[E2E_TC_043] The Order Summary should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryTotal,
                            `[E2E_TC_043] The final payable amount should be ${expectedTotal}`
                        ).toHaveText(expectedTotal);

                        await expect(
                            checkoutPage.summaryPaymentTypeSection,
                            "[E2E_TC_043] The Order Summary should display Credit Card as the payment type"
                        ).toContainText(e2eCheckoutData.paymentType);

                        await expect(
                            checkoutPage.summaryInvoiceAddressSection,
                            "[E2E_TC_043] The Order Summary should display the Invoice Address"
                        ).toContainText(invoiceAddress.address);

                        await expect(
                            checkoutPage.summaryShippingAddressSection,
                            "[E2E_TC_043] The Order Summary should display the separate Shipping Address"
                        ).toContainText(shippingAddress.address);
                        await expect(
                            checkoutPage.summaryDeliveryTypeSection,
                            "[E2E_TC_043] The Order Summary should display Standard delivery"
                        ).toContainText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();

                        await expect(
                            checkoutPage.orderConfirmationMessage,
                            "[E2E_TC_043] The order-submission confirmation message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();

                        await expect(
                            orderCompletedPage.orderCompletedText,
                            "[E2E_TC_043] The Order Completed page should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.completedText);

                        await expect(
                            orderCompletedPage.thankYouHeading,
                            "[E2E_TC_043] The order-completion thank-you message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);

                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails
                            .replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "")
                            .trim();

                        expect(
                            generatedOrderNumber,
                            "[E2E_TC_043] A non-empty order number should be generated"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_043] The application home page should be displayed after selecting Return to Shop"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.emptyCartMessage,
                            "[E2E_TC_043] The active Shopping Cart should be empty after the order is completed"
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_044 - Verify shopper purchases two compared available products using Credit Card and a separate Shipping Address",
            async ({
                homePage,
                productCatalogPage,
                productListPage,
                productDetailsPage,
                catalogSearchPage,
                productComparisonPage,
                productFiltersPage,
                shoppingCartPage,
                checkoutPage,
                checkoutWorkflowHelper,
                orderCompletedPage,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
            }) => {
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(
                    creditCard.expirationYearsAhead
                );

                let firstProductName = "";
                let secondProductName = "";
                let expectedTotal = "";

                await test.step(
                    "Compare two available Flat Screen TVs and add both products to the Shopping Cart",
                    async () => {
                        const firstProduct = productComparisonData.products.flatWatch;
                        const secondProduct = productComparisonData.products.flatWatchHd37;
                        firstProductName = firstProduct.name;
                        secondProductName = secondProduct.name;

                        await productCatalogPage.selectCategory(productComparisonData.categories.flatScreenTvs);
                        await comparisonWorkflowHelper.addProductToComparison(firstProduct);
                        await comparisonWorkflowHelper.addProductToComparison(secondProduct);

                        await expect(productComparisonPage.comparisonCard(firstProduct.name, firstProduct.code), `[E2E_TC_044] ${firstProduct.name} should be displayed in Product Comparison`).toBeVisible();
                        await expect(productComparisonPage.comparisonCard(secondProduct.name, secondProduct.code), `[E2E_TC_044] ${secondProduct.name} should be displayed in Product Comparison`).toBeVisible();

                        await productComparisonPage.addComparedProductToCart(firstProduct.name, firstProduct.code);
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(firstProduct.name)), `[E2E_TC_044] ${firstProduct.name} should be added from Product Comparison`).toBeVisible();
                        await shoppingCartPage.waitForAddedToCartMessageToClose(buildAddedToCartMessage(firstProduct.name));
                        await productComparisonPage.addComparedProductToCart(secondProduct.name, secondProduct.code);
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(secondProduct.name)), `[E2E_TC_044] ${secondProduct.name} should be added from Product Comparison`).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and review both active cart items",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[E2E_TC_044] The Shopping Cart view should be displayed"
                        ).toHaveText(shoppingCartData.headings.shoppingCart);

                        await expect(
                            shoppingCartPage.cartProductName(firstProductName),
                            `[E2E_TC_044] ${firstProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_044] ${firstProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductName(secondProductName),
                            `[E2E_TC_044] ${secondProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_044] ${secondProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        const displayedProducts = await shoppingCartPage.getDisplayedCartProductNames();
                        expect(
                            displayedProducts.length,
                            "[E2E_TC_044] The Shopping Cart should contain two separate product entries"
                        ).toBe(2);

                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(
                            expectedTotal,
                            "[E2E_TC_044] The Shopping Cart should display a non-empty combined total"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(
                            shoppingCartPage.proceedButton,
                            "[E2E_TC_044] The Proceed button should be enabled"
                        ).toBeEnabled();

                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutHeading,
                            "[E2E_TC_044] The Checkout view should be displayed"
                        ).toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review both products and the combined total at the Checkout Items stage",
                    async () => {
                        await expect(
                            checkoutPage.checkoutProductName(firstProductName),
                            `[E2E_TC_044] Checkout should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_044] Checkout should display ${firstProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductName(secondProductName),
                            `[E2E_TC_044] Checkout should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_044] Checkout should display ${secondProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_044] Checkout should display the combined Shopping Cart total ${expectedTotal}`
                        ).toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card checkout details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });

                        await expect(
                            checkoutPage.invoiceAddressStep,
                            "[E2E_TC_044] The Invoice Address stage should be displayed after entering valid Credit Card details"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Enter the Invoice Address and use a separate Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper.continueWithSeparateShippingAddress(
                            invoiceAddress,
                            shippingAddress
                        );

                        await expect(
                            checkoutPage.deliveryTypeStep,
                            "[E2E_TC_044] The Delivery Type stage should be displayed after entering the separate Shipping Address"
                        ).toBeVisible();

                        await expect(
                            checkoutPage.defaultStandardDeliveryOption,
                            "[E2E_TC_044] Standard should be displayed as the default delivery type"
                        ).toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();

                        await expect(
                            checkoutPage.summaryProductRow(firstProductName),
                            `[E2E_TC_044] The Order Summary should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryProductRow(secondProductName),
                            `[E2E_TC_044] The Order Summary should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryTotal,
                            `[E2E_TC_044] The final payable amount should be ${expectedTotal}`
                        ).toHaveText(expectedTotal);

                        await expect(
                            checkoutPage.summaryPaymentTypeSection,
                            "[E2E_TC_044] The Order Summary should display Credit Card as the payment type"
                        ).toContainText(e2eCheckoutData.paymentType);

                        await expect(
                            checkoutPage.summaryInvoiceAddressSection,
                            "[E2E_TC_044] The Order Summary should display the Invoice Address"
                        ).toContainText(invoiceAddress.address);

                        await expect(
                            checkoutPage.summaryShippingAddressSection,
                            "[E2E_TC_044] The Order Summary should display the separate Shipping Address"
                        ).toContainText(shippingAddress.address);
                        await expect(
                            checkoutPage.summaryDeliveryTypeSection,
                            "[E2E_TC_044] The Order Summary should display Standard delivery"
                        ).toContainText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();

                        await expect(
                            checkoutPage.orderConfirmationMessage,
                            "[E2E_TC_044] The order-submission confirmation message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();

                        await expect(
                            orderCompletedPage.orderCompletedText,
                            "[E2E_TC_044] The Order Completed page should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.completedText);

                        await expect(
                            orderCompletedPage.thankYouHeading,
                            "[E2E_TC_044] The order-completion thank-you message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);

                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails
                            .replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "")
                            .trim();

                        expect(
                            generatedOrderNumber,
                            "[E2E_TC_044] A non-empty order number should be generated"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_044] The application home page should be displayed after selecting Return to Shop"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.emptyCartMessage,
                            "[E2E_TC_044] The active Shopping Cart should be empty after the order is completed"
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_045 - Verify shopper purchases two products filtered by Available status using Credit Card and a separate Shipping Address",
            async ({
                homePage,
                productCatalogPage,
                productListPage,
                productDetailsPage,
                catalogSearchPage,
                productComparisonPage,
                productFiltersPage,
                shoppingCartPage,
                checkoutPage,
                checkoutWorkflowHelper,
                orderCompletedPage,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
            }) => {
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(
                    creditCard.expirationYearsAhead
                );

                let firstProductName = "";
                let secondProductName = "";
                let expectedTotal = "";

                await test.step(
                    "Filter the Accessories category by Available status and add two displayed products",
                    async () => {
                        await filterWorkflowHelper.openFiltersForCategory(productFiltersData.categories.accessories);
                        await productFiltersPage.openFilterGroup(productFiltersData.groups.availability);
                        await productFiltersPage.selectFilterOption(productFiltersData.availability.available);
                        await productFiltersPage.applyFilters();

                        const statuses = await productListPage.getDisplayedProductStatuses();
                        expect(statuses.length, "[E2E_TC_045] Available filtering should return products").toBeGreaterThanOrEqual(2);
                        for (const status of statuses) {
                            expect(status, "[E2E_TC_045] Every displayed filtered product should be Available").toBe(productFiltersData.availability.available);
                        }

                        const names = await productListPage.getDisplayedProductNames();
                        firstProductName = names[0];
                        secondProductName = names[1];
                        expect(secondProductName, "[E2E_TC_045] A second available filtered product should be displayed").toBeTruthy();

                        await productListPage.selectProduct(firstProductName);
                        await productDetailsPage.addProductToCart();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(firstProductName)), `[E2E_TC_045] ${firstProductName} should be added from filtered results`).toBeVisible();
                        await shoppingCartPage.waitForAddedToCartMessageToClose(buildAddedToCartMessage(firstProductName));
                        // await productCatalogPage.returnToCategoryList();
                        await productListPage.selectProduct(secondProductName);
                        await productDetailsPage.addProductToCart();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(secondProductName)), `[E2E_TC_045] ${secondProductName} should be added from filtered results`).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and review both active cart items",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[E2E_TC_045] The Shopping Cart view should be displayed"
                        ).toHaveText(shoppingCartData.headings.shoppingCart);

                        await expect(
                            shoppingCartPage.cartProductName(firstProductName),
                            `[E2E_TC_045] ${firstProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_045] ${firstProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductName(secondProductName),
                            `[E2E_TC_045] ${secondProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_045] ${secondProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        const displayedProducts = await shoppingCartPage.getDisplayedCartProductNames();
                        expect(
                            displayedProducts.length,
                            "[E2E_TC_045] The Shopping Cart should contain two separate product entries"
                        ).toBe(2);

                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(
                            expectedTotal,
                            "[E2E_TC_045] The Shopping Cart should display a non-empty combined total"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(
                            shoppingCartPage.proceedButton,
                            "[E2E_TC_045] The Proceed button should be enabled"
                        ).toBeEnabled();

                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutHeading,
                            "[E2E_TC_045] The Checkout view should be displayed"
                        ).toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review both products and the combined total at the Checkout Items stage",
                    async () => {
                        await expect(
                            checkoutPage.checkoutProductName(firstProductName),
                            `[E2E_TC_045] Checkout should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_045] Checkout should display ${firstProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductName(secondProductName),
                            `[E2E_TC_045] Checkout should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_045] Checkout should display ${secondProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_045] Checkout should display the combined Shopping Cart total ${expectedTotal}`
                        ).toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card checkout details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });

                        await expect(
                            checkoutPage.invoiceAddressStep,
                            "[E2E_TC_045] The Invoice Address stage should be displayed after entering valid Credit Card details"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Enter the Invoice Address and use a separate Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper.continueWithSeparateShippingAddress(
                            invoiceAddress,
                            shippingAddress
                        );

                        await expect(
                            checkoutPage.deliveryTypeStep,
                            "[E2E_TC_045] The Delivery Type stage should be displayed after entering the separate Shipping Address"
                        ).toBeVisible();

                        await expect(
                            checkoutPage.defaultStandardDeliveryOption,
                            "[E2E_TC_045] Standard should be displayed as the default delivery type"
                        ).toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();

                        await expect(
                            checkoutPage.summaryProductRow(firstProductName),
                            `[E2E_TC_045] The Order Summary should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryProductRow(secondProductName),
                            `[E2E_TC_045] The Order Summary should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryTotal,
                            `[E2E_TC_045] The final payable amount should be ${expectedTotal}`
                        ).toHaveText(expectedTotal);

                        await expect(
                            checkoutPage.summaryPaymentTypeSection,
                            "[E2E_TC_045] The Order Summary should display Credit Card as the payment type"
                        ).toContainText(e2eCheckoutData.paymentType);

                        await expect(
                            checkoutPage.summaryInvoiceAddressSection,
                            "[E2E_TC_045] The Order Summary should display the Invoice Address"
                        ).toContainText(invoiceAddress.address);

                        await expect(
                            checkoutPage.summaryShippingAddressSection,
                            "[E2E_TC_045] The Order Summary should display the separate Shipping Address"
                        ).toContainText(shippingAddress.address);
                        await expect(
                            checkoutPage.summaryDeliveryTypeSection,
                            "[E2E_TC_045] The Order Summary should display Standard delivery"
                        ).toContainText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();

                        await expect(
                            checkoutPage.orderConfirmationMessage,
                            "[E2E_TC_045] The order-submission confirmation message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();

                        await expect(
                            orderCompletedPage.orderCompletedText,
                            "[E2E_TC_045] The Order Completed page should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.completedText);

                        await expect(
                            orderCompletedPage.thankYouHeading,
                            "[E2E_TC_045] The order-completion thank-you message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);

                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails
                            .replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "")
                            .trim();

                        expect(
                            generatedOrderNumber,
                            "[E2E_TC_045] A non-empty order number should be generated"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_045] The application home page should be displayed after selecting Return to Shop"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.emptyCartMessage,
                            "[E2E_TC_045] The active Shopping Cart should be empty after the order is completed"
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_046 - Verify shopper purchases two products matching Availability, Price, and Supplier filters using Credit Card and a separate Shipping Address",
            async ({
                homePage,
                productCatalogPage,
                productListPage,
                productDetailsPage,
                catalogSearchPage,
                productComparisonPage,
                productFiltersPage,
                shoppingCartPage,
                checkoutPage,
                checkoutWorkflowHelper,
                orderCompletedPage,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
            }) => {
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(
                    creditCard.expirationYearsAhead
                );

                let firstProductName = "";
                let secondProductName = "";
                let expectedTotal = "";

                await test.step(
                    "Apply Availability, Price, and Supplier filters and add two matching products",
                    async () => {
                        await filterWorkflowHelper.openFiltersForCategory(productFiltersData.categories.accessories);
                        await filterWorkflowHelper.configureAllFilters({
                            availabilityGroup: productFiltersData.groups.availability,
                            availabilityOption: productFiltersData.availability.available,
                            priceGroup: productFiltersData.groups.price,
                            maximumPrice: productFiltersData.price.selectedMaximum,
                            supplierGroup: productFiltersData.groups.supplier,
                            supplierOption: productFiltersData.suppliers.titanium,
                        });

                        const names = await productListPage.getDisplayedProductNames();
                        const statuses = await productListPage.getDisplayedProductStatuses();
                        const suppliers = await productListPage.getDisplayedProductSuppliers();
                        expect(names.length, "[E2E_TC_046] Combined filtering should return at least two matching products").toBeGreaterThanOrEqual(2);
                        statuses.forEach((status) => expect(status, "[E2E_TC_046] Every combined-filtered product should be Available").toBe(productFiltersData.availability.available));
                        suppliers.forEach((supplier) => expect(supplier, "[E2E_TC_046] Every combined-filtered product should match the selected supplier").toContain(productFiltersData.suppliers.titanium));

                        firstProductName = names[0];
                        secondProductName = names[1];
                        await productListPage.selectProduct(firstProductName);
                        await productDetailsPage.addProductToCart();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(firstProductName)), `[E2E_TC_046] ${firstProductName} should be added from combined-filtered results`).toBeVisible();
                        await shoppingCartPage.waitForAddedToCartMessageToClose(buildAddedToCartMessage(firstProductName));
                        // await productCatalogPage.returnToCategoryList();
                        await productListPage.selectProduct(secondProductName);
                        await productDetailsPage.addProductToCart();
                        await expect(shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(secondProductName)), `[E2E_TC_046] ${secondProductName} should be added from combined-filtered results`).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and review both active cart items",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.cartPageHeading,
                            "[E2E_TC_046] The Shopping Cart view should be displayed"
                        ).toHaveText(shoppingCartData.headings.shoppingCart);

                        await expect(
                            shoppingCartPage.cartProductName(firstProductName),
                            `[E2E_TC_046] ${firstProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_046] ${firstProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductName(secondProductName),
                            `[E2E_TC_046] ${secondProductName} should be displayed as a separate Shopping Cart entry`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_046] ${secondProductName} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        const displayedProducts = await shoppingCartPage.getDisplayedCartProductNames();
                        expect(
                            displayedProducts.length,
                            "[E2E_TC_046] The Shopping Cart should contain two separate product entries"
                        ).toBe(2);

                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(
                            expectedTotal,
                            "[E2E_TC_046] The Shopping Cart should display a non-empty combined total"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Proceed from the Shopping Cart to Checkout",
                    async () => {
                        await expect(
                            shoppingCartPage.proceedButton,
                            "[E2E_TC_046] The Proceed button should be enabled"
                        ).toBeEnabled();

                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutHeading,
                            "[E2E_TC_046] The Checkout view should be displayed"
                        ).toHaveText(shoppingCartData.headings.checkout);
                    }
                );

                await test.step(
                    "Review both products and the combined total at the Checkout Items stage",
                    async () => {
                        await expect(
                            checkoutPage.checkoutProductName(firstProductName),
                            `[E2E_TC_046] Checkout should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(firstProductName, quantity.displayedText),
                            `[E2E_TC_046] Checkout should display ${firstProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductName(secondProductName),
                            `[E2E_TC_046] Checkout should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductQuantity(secondProductName, quantity.displayedText),
                            `[E2E_TC_046] Checkout should display ${secondProductName} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_046] Checkout should display the combined Shopping Cart total ${expectedTotal}`
                        ).toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card checkout details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });

                        await expect(
                            checkoutPage.invoiceAddressStep,
                            "[E2E_TC_046] The Invoice Address stage should be displayed after entering valid Credit Card details"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Enter the Invoice Address and use a separate Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper.continueWithSeparateShippingAddress(
                            invoiceAddress,
                            shippingAddress
                        );

                        await expect(
                            checkoutPage.deliveryTypeStep,
                            "[E2E_TC_046] The Delivery Type stage should be displayed after entering the separate Shipping Address"
                        ).toBeVisible();

                        await expect(
                            checkoutPage.defaultStandardDeliveryOption,
                            "[E2E_TC_046] Standard should be displayed as the default delivery type"
                        ).toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();

                        await expect(
                            checkoutPage.summaryProductRow(firstProductName),
                            `[E2E_TC_046] The Order Summary should display ${firstProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryProductRow(secondProductName),
                            `[E2E_TC_046] The Order Summary should display ${secondProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryTotal,
                            `[E2E_TC_046] The final payable amount should be ${expectedTotal}`
                        ).toHaveText(expectedTotal);

                        await expect(
                            checkoutPage.summaryPaymentTypeSection,
                            "[E2E_TC_046] The Order Summary should display Credit Card as the payment type"
                        ).toContainText(e2eCheckoutData.paymentType);

                        await expect(
                            checkoutPage.summaryInvoiceAddressSection,
                            "[E2E_TC_046] The Order Summary should display the Invoice Address"
                        ).toContainText(invoiceAddress.address);

                        await expect(
                            checkoutPage.summaryShippingAddressSection,
                            "[E2E_TC_046] The Order Summary should display the separate Shipping Address"
                        ).toContainText(shippingAddress.address);
                        await expect(
                            checkoutPage.summaryDeliveryTypeSection,
                            "[E2E_TC_046] The Order Summary should display Standard delivery"
                        ).toContainText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Submit the order",
                    async () => {
                        await checkoutPage.submitOrder();

                        await expect(
                            checkoutPage.orderConfirmationMessage,
                            "[E2E_TC_046] The order-submission confirmation message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);
                    }
                );

                await test.step(
                    "Confirm the order submission",
                    async () => {
                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();

                        await expect(
                            orderCompletedPage.orderCompletedText,
                            "[E2E_TC_046] The Order Completed page should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.completedText);

                        await expect(
                            orderCompletedPage.thankYouHeading,
                            "[E2E_TC_046] The order-completion thank-you message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.thankYouMessage);

                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails
                            .replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "")
                            .trim();

                        expect(
                            generatedOrderNumber,
                            "[E2E_TC_046] A non-empty order number should be generated"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_046] The application home page should be displayed after selecting Return to Shop"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.emptyCartMessage,
                            "[E2E_TC_046] The active Shopping Cart should be empty after the order is completed"
                        ).toBeVisible();
                    }
                );
            }
        );
            test(
            "E2E_TC_047 - Verify shopper combines promoted, filtered comparison, search, Save for Later, and separate Shipping Address workflows",
            async ({
                homePage,
                productCatalogPage,
                productListPage,
                productDetailsPage,
                catalogSearchPage,
                productComparisonPage,
                productFiltersPage,
                shoppingCartPage,
                checkoutPage,
                checkoutWorkflowHelper,
                orderCompletedPage,
                comparisonWorkflowHelper,
                filterWorkflowHelper,
            }) => {
                const outOfStockProduct = productComparisonData.products.widescreenDvdPlayer;
                const availableComparisonProduct = productComparisonData.products.portableDvdPlayer;
                const searchedProduct = productComparisonData.products.flatWatch;
                const quantity = shoppingCartData.quantities.one;
                const creditCard = e2eCheckoutData.creditCard;
                const invoiceAddress = e2eCheckoutData.invoiceAddress;
                const shippingAddress = e2eCheckoutData.shippingAddress;
                const expirationDate = generateFutureExpirationDate(creditCard.expirationYearsAhead);

                let promotedProductName = "";
                let expectedTotal = "";

                await test.step(
                    "Add an available product from Promoted Items",
                    async () => {
                        await expect(
                            homePage.promotedItemsHeading,
                            "[E2E_TC_047] The Promoted Items section should be displayed"
                        ).toBeVisible();

                        promotedProductName = await homePage.addFirstAvailablePromotedProductToCart();

                        expect(
                            promotedProductName,
                            "[E2E_TC_047] An available promoted product name should be captured"
                        ).not.toBe("");

                        await expect(
                            shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(promotedProductName)),
                            `[E2E_TC_047] A confirmation message should indicate that ${promotedProductName} was added from Promoted Items`
                        ).toBeVisible();

                        await shoppingCartPage.waitForAddedToCartMessageToClose(
                            buildAddedToCartMessage(promotedProductName)
                        );
                    }
                );

                await test.step(
                    "Filter Accessories to show Available and Out of Stock products",
                    async () => {
                        await filterWorkflowHelper.openFiltersForCategory(productFiltersData.categories.accessories);
                        await productFiltersPage.openFilterGroup(productFiltersData.groups.availability);
                        await productFiltersPage.selectFilterOption(productFiltersData.availability.available);
                        await productFiltersPage.selectFilterOption(productFiltersData.availability.outOfStock);
                        await productFiltersPage.applyFilters();

                        const displayedStatuses = await productListPage.getDisplayedProductStatuses();

                        expect(
                            displayedStatuses,
                            "[E2E_TC_047] The filtered list should contain an Available product"
                        ).toContain(productFiltersData.availability.available);

                        expect(
                            displayedStatuses,
                            "[E2E_TC_047] The filtered list should contain an Out of Stock product"
                        ).toContain(productFiltersData.availability.outOfStock);
                    }
                );

                await test.step(
                    "Compare an out-of-stock product with an available product",
                    async () => {
                        await comparisonWorkflowHelper.addProductToComparison(outOfStockProduct);
                        await comparisonWorkflowHelper.addProductToComparison(availableComparisonProduct);

                        await expect(
                            productComparisonPage.comparisonCard(outOfStockProduct.name, outOfStockProduct.code),
                            `[E2E_TC_047] ${outOfStockProduct.name} should be displayed in Product Comparison`
                        ).toBeVisible();

                        await expect(
                            productComparisonPage.productStatus(outOfStockProduct.name, outOfStockProduct.code),
                            `[E2E_TC_047] ${outOfStockProduct.name} should remain ${outOfStockProduct.status}`
                        ).toHaveText(outOfStockProduct.status);

                        await expect(
                            productComparisonPage.comparisonCard(availableComparisonProduct.name, availableComparisonProduct.code),
                            `[E2E_TC_047] ${availableComparisonProduct.name} should be displayed in Product Comparison`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    `Add the out-of-stock ${outOfStockProduct.name} from Product Comparison`,
                    async () => {
                        await productComparisonPage.addComparedProductToCart(
                            outOfStockProduct.name,
                            outOfStockProduct.code
                        );

                        await expect(
                            shoppingCartPage.dialogMessage(productComparisonData.dialogs.outOfStockMessage),
                            "[E2E_TC_047] The delayed-shipment confirmation should be displayed"
                        ).toBeVisible();

                        await shoppingCartPage.selectDialogAction(productComparisonData.dialogs.buttons.ok);
                    }
                );

                await test.step(
                    `Find ${searchedProduct.name} using Product Search and add it to the Shopping Cart`,
                    async () => {
                        await catalogSearchPage.returnToSearchResults();
                        await catalogSearchPage.enterSearchTerm(catalogSearchData.partialTerm);

                        await expect(
                            catalogSearchPage.searchResult(searchedProduct.name),
                            `[E2E_TC_047] Search results should display ${searchedProduct.name}`
                        ).toBeVisible();

                        await catalogSearchPage.selectSearchResult(searchedProduct.name);

                        await expect(
                            productDetailsPage.productStatus(searchedProduct.name, searchedProduct.status),
                            `[E2E_TC_047] ${searchedProduct.name} should be displayed as ${searchedProduct.status}`
                        ).toBeVisible();

                        await productDetailsPage.addProductToCart();

                        await expect(
                            shoppingCartPage.addedToCartMessage(buildAddedToCartMessage(searchedProduct.name)),
                            `[E2E_TC_047] ${searchedProduct.name} should be added from Product Search`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart and review all three added products",
                    async () => {
                        await shoppingCartPage.openShoppingCart();

                        await expect(
                            shoppingCartPage.cartProductName(promotedProductName),
                            `[E2E_TC_047] ${promotedProductName} should be displayed in the Shopping Cart`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductName(outOfStockProduct.name),
                            `[E2E_TC_047] ${outOfStockProduct.name} should be displayed in the Shopping Cart`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductName(searchedProduct.name),
                            `[E2E_TC_047] ${searchedProduct.name} should be displayed in the Shopping Cart`
                        ).toBeVisible();

                        const displayedProducts = await shoppingCartPage.getDisplayedCartProductNames();
                        expect(
                            displayedProducts.length,
                            "[E2E_TC_047] The Shopping Cart should contain three active product entries before Save for Later"
                        ).toBe(3);
                    }
                );

                await test.step(
                    `Save ${searchedProduct.name} for later`,
                    async () => {
                        await shoppingCartPage.openEditCart();
                        await shoppingCartPage.moveProductToSavedItems(searchedProduct.name);

                        await expect(
                            shoppingCartPage.savedProductName(searchedProduct.name),
                            `[E2E_TC_047] ${searchedProduct.name} should be displayed in Items saved for later`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductRow(searchedProduct.name),
                            `[E2E_TC_047] ${searchedProduct.name} should no longer be displayed in the active Shopping Cart`
                        ).toBeHidden();

                        await shoppingCartPage.saveCartChanges();

                        expectedTotal = (await shoppingCartPage.cartTotal.innerText()).trim();
                        expect(
                            expectedTotal,
                            "[E2E_TC_047] The active Shopping Cart should display a non-empty total after Save for Later"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Proceed with the two active products to Checkout",
                    async () => {
                        await expect(
                            shoppingCartPage.proceedButton,
                            "[E2E_TC_047] The Proceed button should be enabled"
                        ).toBeEnabled();

                        await shoppingCartPage.selectProceed();
                        await checkoutPage.waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutProductName(promotedProductName),
                            `[E2E_TC_047] Checkout should display ${promotedProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductName(outOfStockProduct.name),
                            `[E2E_TC_047] Checkout should display ${outOfStockProduct.name}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutProductName(searchedProduct.name),
                            `[E2E_TC_047] The saved-for-later ${searchedProduct.name} should not be included in Checkout`
                        ).toBeHidden();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_047] Checkout should display the active-cart total ${expectedTotal}`
                        ).toHaveText(expectedTotal);
                    }
                );

                await test.step(
                    "Complete the Credit Card checkout details",
                    async () => {
                        await checkoutWorkflowHelper.completeCreditCardDetails({
                            cardholderName: creditCard.cardholderName,
                            cardNumber: creditCard.cardNumber,
                            securityCode: creditCard.securityCode,
                            expirationDate,
                        });

                        await expect(
                            checkoutPage.invoiceAddressStep,
                            "[E2E_TC_047] The Invoice Address stage should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Enter the Invoice Address and use a separate Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper.continueWithSeparateShippingAddress(
                            invoiceAddress,
                            shippingAddress
                        );

                        await expect(
                            checkoutPage.deliveryTypeStep,
                            "[E2E_TC_047] The Delivery Type stage should be displayed"
                        ).toBeVisible();

                        await expect(
                            checkoutPage.defaultStandardDeliveryOption,
                            "[E2E_TC_047] Standard should be displayed as the default delivery type"
                        ).toHaveText(e2eCheckoutData.deliveryType);
                    }
                );

                await test.step(
                    "Open and review the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper.openOrderSummary();

                        await expect(
                            checkoutPage.summaryProductRow(promotedProductName),
                            `[E2E_TC_047] The Order Summary should display ${promotedProductName}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryProductRow(outOfStockProduct.name),
                            `[E2E_TC_047] The Order Summary should display ${outOfStockProduct.name}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.summaryTotal,
                            `[E2E_TC_047] The final payable amount should be ${expectedTotal}`
                        ).toHaveText(expectedTotal);

                        await expect(
                            checkoutPage.summaryShippingAddressSection,
                            "[E2E_TC_047] The Order Summary should display the separate Shipping Address"
                        ).toContainText(shippingAddress.address);
                    }
                );

                await test.step(
                    "Submit and confirm the order",
                    async () => {
                        await checkoutPage.submitOrder();

                        await expect(
                            checkoutPage.orderConfirmationMessage,
                            "[E2E_TC_047] The order-submission confirmation message should be displayed"
                        ).toHaveText(e2eCheckoutData.orderSubmission.confirmationMessage);

                        await checkoutPage.confirmOrderSubmission();
                        await orderCompletedPage.waitForOrderCompletedPage();

                        await expect(
                            orderCompletedPage.orderCompletedText,
                            "[E2E_TC_047] The Order Completed page should be displayed"
                        ).toHaveText(e2eCheckoutData.orderCompletion.completedText);

                        const orderNumberDetails = await orderCompletedPage.orderNumberDetails.innerText();
                        const generatedOrderNumber = orderNumberDetails
                            .replace(e2eCheckoutData.orderCompletion.orderNumberLabel, "")
                            .trim();

                        expect(
                            generatedOrderNumber,
                            "[E2E_TC_047] A non-empty order number should be generated"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage.returnToShop();
                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_047] The application home page should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after the completed order",
                    async () => {
                        await shoppingCartPage.openShoppingCart();
                        await expect(
                            shoppingCartPage.emptyCartMessage,
                            "[E2E_TC_047] The active Shopping Cart should be empty after the order is completed"
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_048 - Verify shopper adds the same available product twice and completes the purchase",
            async ({
                homePage,
                cartWorkflowHelper,
                shoppingCartPage,
                checkoutPage,
                checkoutWorkflowHelper,
                orderCompletedPage,
            }) => {
                const product =
                    shoppingCartData.products
                        .flatWatchHD41;

                const quantity =
                    shoppingCartData.quantities
                        .two;

                const creditCard =
                    e2eCheckoutData.creditCard;

                const expirationDate =
                    generateFutureExpirationDate(
                        creditCard.expirationYearsAhead
                    );

                const expectedTotalAmount =
                    product.unitPrice *
                    quantity.value;

                let expectedTotalText = "";

                await test.step(
                    `Add ${quantity.value} quantities of ${product.name} to the Shopping Cart`,
                    async () => {
                        await cartWorkflowHelper
                            .addAvailableProductsFromSameCategory(
                                shoppingCartData.categories
                                    .flatScreenTvs,
                                [
                                    {
                                        name: product.name,

                                        quantity:
                                            quantity.value,

                                        addedToCartMessage:
                                            buildAddedToCartMessage(
                                                product.name
                                            ),
                                    },
                                ]
                            );

                        await expect(
                            shoppingCartPage
                                .addedToCartMessage(
                                    buildAddedToCartMessage(
                                        product.name
                                    )
                                ),
                            `[E2E_TC_048] The second quantity of ${product.name} should be added successfully`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Shopping Cart",
                    async () => {
                        await shoppingCartPage
                            .openShoppingCart();

                        await expect(
                            shoppingCartPage
                                .cartPageHeading,
                            "[E2E_TC_048] The Shopping Cart view should be displayed"
                        ).toHaveText(
                            shoppingCartData.headings
                                .shoppingCart
                        );
                    }
                );

                await test.step(
                    `Review the Shopping Cart entry for ${product.name}`,
                    async () => {
                        await expect(
                            shoppingCartPage
                                .cartProductRow(
                                    product.name
                                ),
                            `[E2E_TC_048] ${product.name} should remain as one Shopping Cart entry`
                        ).toHaveCount(1);

                        await expect(
                            shoppingCartPage
                                .cartProductQuantity(
                                    product.name,
                                    quantity.displayedText
                                ),
                            `[E2E_TC_048] ${product.name} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage
                                .cartProductPrice(
                                    product.name
                                ),
                            `[E2E_TC_048] The unit price of ${product.name} should remain ${product.displayedPrice}`
                        ).toHaveText(
                            product.displayedPrice
                        );
                    }
                );

                await test.step(
                    "Review the Shopping Cart total",
                    async () => {
                        expectedTotalText = (
                            await shoppingCartPage
                                .cartTotal
                                .innerText()
                        ).trim();

                        const displayedTotalAmount =
                            convertDisplayedPriceToNumber(
                                expectedTotalText
                            );

                        expect(
                            displayedTotalAmount,
                            `[E2E_TC_048] The Shopping Cart total should equal ${quantity.value} multiplied by the unit price of ${product.name}`
                        ).toBeCloseTo(
                            expectedTotalAmount,
                            2
                        );
                    }
                );

                await test.step(
                    "Proceed to Checkout",
                    async () => {
                        await shoppingCartPage
                            .selectProceed();

                        await checkoutPage
                            .waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutHeading,
                            "[E2E_TC_048] The Checkout view should be displayed"
                        ).toHaveText(
                            shoppingCartData.headings
                                .checkout
                        );
                    }
                );

                await test.step(
                    `Review ${product.name} at the Checkout Items stage`,
                    async () => {
                        await expect(
                            checkoutPage
                                .checkoutProductName(
                                    product.name
                                ),
                            `[E2E_TC_048] Checkout should display ${product.name}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage
                                .checkoutProductQuantity(
                                    product.name,
                                    quantity.displayedText
                                ),
                            `[E2E_TC_048] Checkout should display ${product.name} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_048] Checkout should display the total ${expectedTotalText}`
                        ).toHaveText(
                            expectedTotalText
                        );
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper
                            .completeCreditCardDetails({
                                cardholderName:
                                    creditCard.cardholderName,

                                cardNumber:
                                    creditCard.cardNumber,

                                securityCode:
                                    creditCard.securityCode,

                                expirationDate,
                            });

                        await expect(
                            checkoutPage
                                .invoiceAddressStep,
                            "[E2E_TC_048] The Invoice Address stage should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Use the Invoice Address as the Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper
                            .continueWithInvoiceAddressAsShipping(
                                e2eCheckoutData
                                    .invoiceAddress
                            );

                        await expect(
                            checkoutPage
                                .deliveryTypeStep,
                            "[E2E_TC_048] The Delivery Type stage should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Review the Standard delivery option",
                    async () => {
                        await expect(
                            checkoutPage
                                .defaultStandardDeliveryOption,
                            "[E2E_TC_048] Standard should be displayed as the default delivery option"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper
                            .openOrderSummary();

                        await expect(
                            checkoutPage
                                .checkoutSummary,
                            "[E2E_TC_048] The Order Summary should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    `Review ${product.name}, its quantity, and the final total in the Order Summary`,
                    async () => {
                        await expect(
                            checkoutPage
                                .checkoutSummary,
                            `[E2E_TC_048] The Order Summary should display ${product.name}`
                        ).toContainText(
                            product.name
                        );

                        await expect(
                            checkoutPage
                                .checkoutSummary,
                            `[E2E_TC_048] The Order Summary should display quantity ${quantity.displayedText}`
                        ).toContainText(
                            quantity.displayedText
                        );

                        await expect(
                            checkoutPage
                                .checkoutSummary,
                            `[E2E_TC_048] The Order Summary should display the final total ${expectedTotalText}`
                        ).toContainText(
                            expectedTotalText
                        );

                        await expect(
                            checkoutPage
                                .checkoutSummary,
                            "[E2E_TC_048] The Order Summary should display Credit Card as the payment type"
                        ).toContainText(
                            e2eCheckoutData.paymentType
                        );

                        await expect(
                            checkoutPage
                                .checkoutSummary,
                            "[E2E_TC_048] The Shipping Address should be the same as the Invoice Address"
                        ).toContainText(
                            e2eCheckoutData
                                .sameAsInvoiceAddressText
                        );

                        await expect(
                            checkoutPage
                                .checkoutSummary,
                            "[E2E_TC_048] The Order Summary should display Standard delivery"
                        ).toContainText(
                            e2eCheckoutData.deliveryType
                        );
                    }
                );

                await test.step(
                    "Submit and confirm the order",
                    async () => {
                        await checkoutPage
                            .submitOrder();

                        await expect(
                            checkoutPage
                                .orderConfirmationMessage,
                            "[E2E_TC_048] The order-submission confirmation message should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderSubmission
                                .confirmationMessage
                        );

                        await checkoutPage
                            .confirmOrderSubmission();

                        await orderCompletedPage
                            .waitForOrderCompletedPage();
                    }
                );

                await test.step(
                    "Review the Order Completed page",
                    async () => {
                        await expect(
                            orderCompletedPage
                                .orderCompletedText,
                            "[E2E_TC_048] The Order Completed message should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion
                                .completedText
                        );

                        await expect(
                            orderCompletedPage
                                .thankYouHeading,
                            "[E2E_TC_048] The thank-you message should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion
                                .thankYouMessage
                        );

                        await expect(
                            orderCompletedPage
                                .orderNumberDetails,
                            "[E2E_TC_048] A non-empty order number should be generated"
                        ).toHaveText(
                            /Your order number:\s*\d+/
                        );

                        await expect(
                            orderCompletedPage
                                .returnToShopButton,
                            "[E2E_TC_048] The Return to Shop button should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage
                            .returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_048] The application home page should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the Shopping Cart is empty after completing the order",
                    async () => {
                        await shoppingCartPage
                            .openShoppingCart();

                        await expect(
                            shoppingCartPage
                                .emptyCartMessage,
                            "[E2E_TC_048] The Shopping Cart should be empty after the completed order"
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "E2E_TC_049 - Verify shopper saves an available product for later, restores it to the cart, and completes the purchase",
async ({
  homePage,
  cartWorkflowHelper,
  shoppingCartPage,
  checkoutPage,
  checkoutWorkflowHelper,
  orderCompletedPage,
}) => {
                const product =
                    shoppingCartData.products
                        .beamBreakerB2;

                const quantity =
                    shoppingCartData.quantities
                        .one;

                const creditCard =
                    e2eCheckoutData.creditCard;

                const expirationDate =
                    generateFutureExpirationDate(
                        creditCard.expirationYearsAhead
                    );

                let expectedTotal = "";

await test.step(
  `Add ${product.name} from the Accessories category`,
  async () => {
    await cartWorkflowHelper
      .addAvailableProductsFromSameCategory(
        shoppingCartData
          .categories.accessories,
        [
          {
            name: product.name,

            quantity:
              quantity.value,

            addedToCartMessage:
              buildAddedToCartMessage(
                product.name
              ),
          },
        ]
      );

    await expect(
      shoppingCartPage
        .addedToCartMessage(
          buildAddedToCartMessage(
            product.name
          )
        ),
      `[E2E_TC_049] A confirmation message should indicate that ${product.name} was added`
    ).toBeVisible();
  }
);
                await test.step(
                    "Open the Shopping Cart",
                    async () => {
                        await shoppingCartPage
                            .openShoppingCart();

                        await expect(
                            shoppingCartPage
                                .cartPageHeading,
                            "[E2E_TC_049] The Shopping Cart view should be displayed"
                        ).toHaveText(
                            shoppingCartData.headings
                                .shoppingCart
                        );
                    }
                );

                await test.step(
                    `Review ${product.name} in Items in Shopping Cart`,
                    async () => {
                        await expect(
                            shoppingCartPage.cartProductRow(
                                product.name
                            ),
                            `[E2E_TC_049] ${product.name} should be displayed as one active cart entry`
                        ).toHaveCount(1);

                        await expect(
                            shoppingCartPage.cartProductQuantity(
                                product.name,
                                quantity.displayedText
                            ),
                            `[E2E_TC_049] ${product.name} should be displayed with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartProductPrice(
                                product.name
                            ),
                            `[E2E_TC_049] ${product.name} should retain the unit price ${product.displayedPrice}`
                        ).toHaveText(
                            product.displayedPrice
                        );

                        await expect(
                            shoppingCartPage.cartProductCurrency(
                                product.name
                            ),
                            `[E2E_TC_049] ${product.name} should display the currency ${product.currency}`
                        ).toHaveText(
                            product.currency
                        );

                        expectedTotal = (
                            await shoppingCartPage
                                .cartTotal
                                .innerText()
                        ).trim();

                        expect(
                            expectedTotal,
                            "[E2E_TC_049] The active Shopping Cart should display a non-empty total"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    `Move ${product.name} to Items saved for later`,
                    async () => {
                        await shoppingCartPage
                            .moveProductToSavedItems(
                                product.name
                            );

                        await expect(
                            shoppingCartPage
                                .cartProductRow(
                                    product.name
                                ),
                            `[E2E_TC_049] ${product.name} should no longer be displayed under active cart items`
                        ).toHaveCount(0);

                        await expect(
                            shoppingCartPage
                                .emptyCartMessage,
                            "[E2E_TC_049] Items in Shopping Cart should be empty after saving the product for later"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    `Review ${product.name} under Items saved for later`,
                    async () => {
                        await expect(
                            shoppingCartPage
                                .savedProductRow(
                                    product.name
                                ),
                            `[E2E_TC_049] ${product.name} should be displayed as one saved product entry`
                        ).toHaveCount(1);

                        await expect(
                            shoppingCartPage
                                .savedProductQuantity(
                                    product.name,
                                    quantity.displayedText
                                ),
                            `[E2E_TC_049] The saved product quantity should remain ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage
                                .savedProductPrice(
                                    product.name
                                ),
                            `[E2E_TC_049] The saved product should retain the unit price ${product.displayedPrice}`
                        ).toHaveText(
                            product.displayedPrice
                        );

                        await expect(
                            shoppingCartPage
                                .savedProductCurrency(
                                    product.name
                                ),
                            `[E2E_TC_049] The saved product should retain the currency ${product.currency}`
                        ).toHaveText(
                            product.currency
                        );

                        await expect(
                            shoppingCartPage
                                .restoreToCartControl(
                                    product.name
                                ),
                            `[E2E_TC_049] Add to Shopping Cart should be available for the saved ${product.name}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Review the active Shopping Cart state while the product is saved",
                    async () => {
                        await expect(
                            shoppingCartPage.cartTotal,
                            "[E2E_TC_049] Saved products should not be included in the active cart total"
                        ).toHaveText(
                            shoppingCartData.totals
                                .zero.displayedText
                        );

                        await expect(
                            shoppingCartPage
                                .proceedButton,
                            "[E2E_TC_049] Proceed should be disabled while no active cart product exists"
                        ).toBeDisabled();
                    }
                );

                await test.step(
                    `Restore ${product.name} to Items in Shopping Cart`,
                    async () => {
                        await shoppingCartPage
                            .restoreSavedProductToCart(
                                product.name
                            );

                        await expect(
                            shoppingCartPage
                                .cartProductRow(
                                    product.name
                                ),
                            `[E2E_TC_049] ${product.name} should be restored as one active cart entry`
                        ).toHaveCount(1);

                        await expect(
                            shoppingCartPage
                                .cartProductQuantity(
                                    product.name,
                                    quantity.displayedText
                                ),
                            `[E2E_TC_049] The restored quantity should remain ${quantity.displayedText}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Review the Shopping Cart after restoring the product",
                    async () => {
                        await expect(
                            shoppingCartPage
                                .savedProductRow(
                                    product.name
                                ),
                            `[E2E_TC_049] ${product.name} should no longer be displayed under saved products`
                        ).toHaveCount(0);

                        await expect(
                            shoppingCartPage
                                .noSavedItemsMessage,
                            "[E2E_TC_049] The saved-items section should indicate that no products remain"
                        ).toBeVisible();

                        await expect(
                            shoppingCartPage.cartTotal,
                            `[E2E_TC_049] The restored Shopping Cart total should return to ${expectedTotal}`
                        ).toHaveText(
                            expectedTotal
                        );

                        await expect(
                            shoppingCartPage
                                .proceedButton,
                            "[E2E_TC_049] Proceed should be enabled after restoring the product"
                        ).toBeEnabled();
                    }
                );

                await test.step(
                    "Proceed to Checkout",
                    async () => {
                        await shoppingCartPage
                            .selectProceed();

                        await checkoutPage
                            .waitForCheckoutView();

                        await expect(
                            checkoutPage.checkoutHeading,
                            "[E2E_TC_049] The Checkout view should be displayed"
                        ).toHaveText(
                            shoppingCartData.headings
                                .checkout
                        );
                    }
                );

                await test.step(
                    `Review ${product.name} at the Checkout Items stage`,
                    async () => {
                        await expect(
                            checkoutPage
                                .checkoutProductName(
                                    product.name
                                ),
                            `[E2E_TC_049] Checkout should display ${product.name}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage
                                .checkoutProductQuantity(
                                    product.name,
                                    quantity.displayedText
                                ),
                            `[E2E_TC_049] Checkout should display ${product.name} with quantity ${quantity.displayedText}`
                        ).toBeVisible();

                        await expect(
                            checkoutPage.checkoutTotal,
                            `[E2E_TC_049] Checkout should display the restored cart total ${expectedTotal}`
                        ).toHaveText(
                            expectedTotal
                        );
                    }
                );

                await test.step(
                    "Complete the Credit Card details",
                    async () => {
                        await checkoutWorkflowHelper
                            .completeCreditCardDetails({
                                cardholderName:
                                    creditCard.cardholderName,

                                cardNumber:
                                    creditCard.cardNumber,

                                securityCode:
                                    creditCard.securityCode,

                                expirationDate,
                            });

                        await expect(
                            checkoutPage
                                .invoiceAddressStep,
                            "[E2E_TC_049] The Invoice Address stage should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Use the Invoice Address as the Shipping Address",
                    async () => {
                        await checkoutWorkflowHelper
                            .continueWithInvoiceAddressAsShipping(
                                e2eCheckoutData
                                    .invoiceAddress
                            );

                        await expect(
                            checkoutPage
                                .deliveryTypeStep,
                            "[E2E_TC_049] The Delivery Type stage should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Review the Standard delivery option",
                    async () => {
                        await expect(
                            checkoutPage
                                .defaultStandardDeliveryOption,
                            "[E2E_TC_049] Standard should be displayed as the default delivery option"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Open the Order Summary",
                    async () => {
                        await checkoutWorkflowHelper
                            .openOrderSummary();

                        await expect(
                            checkoutPage.checkoutSummary,
                            "[E2E_TC_049] The Order Summary should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Review the restored product and total in the Order Summary",
                    async () => {
                        await expect(
                            checkoutPage.checkoutSummary,
                            `[E2E_TC_049] The Order Summary should display ${product.name}`
                        ).toContainText(
                            product.name
                        );

                        await expect(
                            checkoutPage.checkoutSummary,
                            `[E2E_TC_049] The Order Summary should display quantity ${quantity.displayedText}`
                        ).toContainText(
                            quantity.displayedText
                        );

                        await expect(
                            checkoutPage.checkoutSummary,
                            `[E2E_TC_049] The Order Summary should display the final total ${expectedTotal}`
                        ).toContainText(
                            expectedTotal
                        );

                        await expect(
                            checkoutPage.checkoutSummary,
                            "[E2E_TC_049] Credit Card should be displayed as the payment type"
                        ).toContainText(
                            e2eCheckoutData.paymentType
                        );

                        await expect(
                            checkoutPage.checkoutSummary,
                            "[E2E_TC_049] The Shipping Address should be the same as the Invoice Address"
                        ).toContainText(
                            e2eCheckoutData
                                .sameAsInvoiceAddressText
                        );

                        await expect(
                            checkoutPage.checkoutSummary,
                            "[E2E_TC_049] Standard delivery should be displayed"
                        ).toContainText(
                            e2eCheckoutData.deliveryType
                        );
                    }
                );

                await test.step(
                    "Submit and confirm the order",
                    async () => {
                        await checkoutPage
                            .submitOrder();

                        await expect(
                            checkoutPage
                                .orderConfirmationMessage,
                            "[E2E_TC_049] The order-submission confirmation message should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderSubmission
                                .confirmationMessage
                        );

                        await checkoutPage
                            .confirmOrderSubmission();

                        await orderCompletedPage
                            .waitForOrderCompletedPage();
                    }
                );

                await test.step(
                    "Review the Order Completed page",
                    async () => {
                        await expect(
                            orderCompletedPage
                                .orderCompletedText,
                            "[E2E_TC_049] The Order Completed message should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion
                                .completedText
                        );

                        await expect(
                            orderCompletedPage
                                .thankYouHeading,
                            "[E2E_TC_049] The thank-you message should be displayed"
                        ).toHaveText(
                            e2eCheckoutData
                                .orderCompletion
                                .thankYouMessage
                        );

                        await expect(
                            orderCompletedPage
                                .orderNumberDetails,
                            "[E2E_TC_049] A non-empty order number should be generated"
                        ).toHaveText(
                            /Your order number:\s*\d+/
                        );

                        await expect(
                            orderCompletedPage
                                .returnToShopButton,
                            "[E2E_TC_049] The Return to Shop button should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await orderCompletedPage
                            .returnToShop();

                        await expect(
                            homePage.welcomeHeading,
                            "[E2E_TC_049] The application home page should be displayed"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the active Shopping Cart is empty after completing the order",
                    async () => {
                        await shoppingCartPage
                            .openShoppingCart();

                        await expect(
                            shoppingCartPage
                                .emptyCartMessage,
                            "[E2E_TC_049] The active Shopping Cart should be empty after the completed order"
                        ).toBeVisible();
                    }
                );
            }
        );
    }
);
