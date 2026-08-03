import {
    test,
    expect,
} from "../pages/shoppingCartFixture";

import {
    homePageData,
} from "../testData/homePageData";

test.describe(
    "REQ-001 | Application Launch and Home Page @functional @homepage",
    () => {
        test.beforeEach(async ({ homePage }) => {
            await test.step(
                "Launch the SAPUI5 Shopping Cart application",
                async () => {
                    await homePage.launchApplication();
                }
            );
        });

        test(
            "TC_001 - Verify the main shopping page is displayed when the application is launched @smoke",
            async ({ homePage }) => {
                await test.step(
                    "Verify the main shopping page is displayed",
                    async () => {
                        await expect(
                            homePage.welcomeHeading,
                            "[TC_001] The Welcome to the Shopping Cart heading should be visible"
                        ).toHaveText(
                            homePageData.headings.welcome
                        );
                    }
                );
            }
        );

        test(
            "TC_002 - Verify the Product Catalog panel is displayed when the application is launched",
            async ({ homePage }) => {
                await test.step(
                    "Verify the Product Catalog panel is displayed",
                    async () => {
                        await expect(
                            homePage.productCatalogHeading,
                            "[TC_002] The Product Catalog heading should be visible"
                        ).toHaveText(
                            homePageData.headings
                                .productCatalog
                        );
                    }
                );
            }
        );

        test(
            "TC_003 - Verify the Promoted Items collection is displayed on the home page",
            async ({ homePage }) => {
                await test.step(
                    "Verify the Promoted Items collection heading is displayed",
                    async () => {
                        await expect(
                            homePage.promotedItemsHeading,
                            "[TC_003] The Promoted Items heading should be visible"
                        ).toHaveText(
                            homePageData.headings
                                .promotedItems
                        );
                    }
                );
            }
        );

        test(
            "TC_004 - Verify products are displayed within the Promoted Items collection",
            async ({ homePage }) => {
                await test.step(
                    "Verify the Promoted Items collection contains at least one product",
                    async () => {
                        await expect(
                            homePage.promotedProductCards.first(),
                            "[TC_004] At least one product card should be displayed within the Promoted Items collection"
                        ).toBeVisible();
                    }
                );
            }
        );

        test(
            "TC_005 - Verify the Recently Viewed Items collection area is available on the home page",
            async ({ homePage }) => {
                await test.step(
                    "Verify the Recently Viewed Items collection area is displayed",
                    async () => {
                        await expect(
                            homePage.recentlyViewedItemsHeading,
                            "[TC_005] The Recently Viewed Items heading should be visible"
                        ).toHaveText(
                            homePageData.headings
                                .recentlyViewedItems
                        );
                    }
                );
            }
        );

        test(
            "TC_006 - Verify the Favorites collection is displayed on the home page",
            async ({ homePage }) => {
                await test.step(
                    "Verify the Favorites collection heading is displayed",
                    async () => {
                        await expect(
                            homePage.favoritesHeading,
                            "[TC_006] The Favorites heading should be visible"
                        ).toHaveText(
                            homePageData.headings.favorites
                        );
                    }
                );
            }
        );

        test(
            "TC_007 - Verify products are displayed within the Favorites collection",
            async ({ homePage }) => {
                await test.step(
                    "Verify the predefined favorite product is displayed",
                    async () => {
                        await expect(
                            homePage.favoriteProduct(
                                homePageData.products.favorite
                            ),
                            `[TC_007] The Favorites collection should display ${homePageData.products.favorite}`
                        ).toBeVisible();
                    }
                );
            }
        );

        test(
            "TC_008 - Verify selecting a product from Promoted Items opens the corresponding product details",
            async ({
                homePage,
                productDetailsPage,
            }) => {
                let selectedProductName = "";

                await test.step(
                    "Select the first displayed product from Promoted Items",
                    async () => {
                        selectedProductName =
                            await homePage
                                .selectFirstPromotedProduct();

                        expect(
                            selectedProductName,
                            "[TC_008] A valid promoted-product name should be captured before navigation"
                        ).not.toBe("");
                    }
                );

                await test.step(
                    "Verify the Product Details page displays the selected promoted product",
                    async () => {
                        await expect(
                            productDetailsPage.productName(
                                selectedProductName
                            ),
                            `[TC_008] Product Details should display the selected promoted product: ${selectedProductName}`
                        ).toBeVisible();
                    }
                );
            }
        );

        test(
            "TC_009 - Verify selecting a product from Favorites opens the corresponding product details",
            async ({
                homePage,
                productDetailsPage,
            }) => {
                const favoriteProductName =
                    homePageData.products.favorite;

                await test.step(
                    "Select the predefined product from Favorites",
                    async () => {
                        await homePage.selectFavoriteProduct(
                            favoriteProductName
                        );
                    }
                );

                await test.step(
                    "Verify Product Details displays the selected favorite product",
                    async () => {
                        await expect(
                            productDetailsPage.productName(
                                favoriteProductName
                            ),
                            `[TC_009] Product Details should display the selected favorite product: ${favoriteProductName}`
                        ).toBeVisible();
                    }
                );
            }
        );
        test(
            "TC_010 - Verify selecting a product from Recently Viewed Items opens the corresponding product details",
            async ({
                homePage,
                productDetailsPage,
            }) => {
                const recentlyViewedProductName =
                    homePageData.products.recentlyViewed;

                await test.step(
                    "Select the predefined product from Recently Viewed Items",
                    async () => {
                        await homePage.selectRecentlyViewedProduct(
                            recentlyViewedProductName
                        );
                    }
                );

                await test.step(
                    "Verify Product Details displays the selected Recently Viewed product",
                    async () => {
                        await expect(
                            productDetailsPage.productName(
                                recentlyViewedProductName
                            ),
                            `[TC_010] Product Details should display the selected Recently Viewed product: ${recentlyViewedProductName}`
                        ).toBeVisible();
                    }
                );
            }
        );

        test(
            "TC_011 - Verify a viewed product is displayed in the Recently Viewed Items collection",
            async ({
                homePage,
                productDetailsPage,
                page,
            }) => {
                test.info().annotations.push({
                    type: "Defect",
                    description:
                        "BUG_001 - Recently Viewed Items is not updated with the viewed product",
                });

                let viewedProductName = "";

                await test.step(
                    "Open a product from the Promoted Items collection",
                    async () => {
                        viewedProductName =
                            await homePage.selectFirstPromotedProduct();

                        await expect(
                            productDetailsPage.productName(
                                viewedProductName
                            ),
                            `[TC_011] Product Details should display the viewed product: ${viewedProductName}`
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Return to the application home page",
                    async () => {
                        await page.goBack({
                            waitUntil: "domcontentloaded",
                        });

                        await expect(
                            homePage.welcomeHeading,
                            "[TC_011] The home page should be displayed after returning from Product Details"
                        ).toBeVisible();
                    }
                );

                await test.step(
                    "Verify the viewed product is displayed in Recently Viewed Items",
                    async () => {
                        await expect(
                            homePage.recentlyViewedProduct(
                                viewedProductName
                            ),
                            `[TC_011] Recently Viewed Items should contain the viewed product: ${viewedProductName}`
                        ).toBeVisible();
                    }
                );
            }
        );
    }
);
