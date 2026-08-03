import {
  test,
  expect,
} from "../pages/shoppingCartFixture";

import {
  productDetailsData,
} from "../testData/productDetailsData";

test.describe(
  "REQ-006 | Product Details @functional @details",
  () => {
    test.beforeEach(
      async ({ homePage }) => {
        await homePage.launchApplication();
      }
    );

    test(
      "TC_049 - Verify the product image can be enlarged and closed without changing the selected product",
      async ({
        productCatalogPage,
        productListPage,
        productDetailsPage,
      }) => {
        const category =
          productDetailsData.flatScreenTvs;

        const product =
          category.primaryProduct;

        let originalImageSource = "";

        await test.step(
          `Select the ${category.categoryName} category`,
          async () => {
            await productCatalogPage.selectCategory(
              category.categoryName
            );

            await expect(
              productCatalogPage.categoryHeading(
                category.categoryName
              ),
              `[TC_049] The ${category.categoryName} product list should be displayed`
            ).toBeVisible();
          }
        );

        await test.step(
          `Select ${product.name}`,
          async () => {
            await productListPage.selectProduct(
              product.name
            );

            await expect(
              productDetailsPage.productName(
                product.name
              ),
              `[TC_049] Product Details should display ${product.name}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Verify the product image is displayed",
          async () => {
            await expect(
              productDetailsPage.productImage,
              `[TC_049] The product image for ${product.name} should be displayed`
            ).toBeVisible();

            originalImageSource =
              (await productDetailsPage
                .productImage
                .getAttribute("src")) ?? "";

            expect(
              originalImageSource,
              `[TC_049] The product image for ${product.name} should have an image source`
            ).not.toBe("");
          }
        );

        await test.step(
          "Select the product image to open the enlarged-image view",
          async () => {
            await productDetailsPage
              .openEnlargedImage();

            await expect(
              productDetailsPage
                .enlargedImageDialog(
                  product.name
                ),
              `[TC_049] The enlarged-image dialog should open for ${product.name}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Verify the enlarged view displays the matching product name and image",
          async () => {
            await expect(
              productDetailsPage
                .enlargedImageName(
                  product.name
                ),
              `[TC_049] The enlarged-image dialog should display ${product.name}`
            ).toBeVisible();

            const enlargedImage =
              productDetailsPage
                .enlargedProductImage(
                  product.name
                );

            await expect(
              enlargedImage,
              `[TC_049] The enlarged product image should be visible`
            ).toBeVisible();

            const enlargedImageSource =
              (await enlargedImage.getAttribute(
                "src"
              )) ?? "";

            expect(
              enlargedImageSource,
              "[TC_049] The enlarged image should match the Product Details image"
            ).toBe(originalImageSource);
          }
        );

        await test.step(
          "Close the enlarged-image view",
          async () => {
            await productDetailsPage
              .closeEnlargedImage(
                product.name
              );

            await expect(
              productDetailsPage
                .enlargedImageDialog(
                  product.name
                ),
              "[TC_049] The enlarged-image dialog should close"
            ).not.toBeVisible();
          }
        );

        await test.step(
          "Verify Product Details still displays the same selected product",
          async () => {
            await expect(
              productDetailsPage.productName(
                product.name
              ),
              `[TC_049] Product Details should continue displaying ${product.name}`
            ).toBeVisible();

            await expect(
              productDetailsPage.productImage,
              `[TC_049] The product image should remain visible after closing the enlarged view`
            ).toBeVisible();
          }
        );
      }
    );

    test(
      "TC_050 - Verify the selected product displays its complete product information",
      async ({
        productCatalogPage,
        productListPage,
        productDetailsPage,
      }) => {
        const category =
          productDetailsData.flatScreenTvs;

        const product =
          category.primaryProduct;

        await test.step(
          `Open Product Details for ${product.name}`,
          async () => {
            await productCatalogPage.selectCategory(
              category.categoryName
            );

            await productListPage.selectProduct(
              product.name
            );

            await expect(
              productDetailsPage.productName(
                product.name
              ),
              `[TC_050] Product Details should display ${product.name}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Verify the product name",
          async () => {
            await expect(
              productDetailsPage.productName(
                product.name
              ),
              `[TC_050] The product name should be ${product.name}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Verify the supplier",
          async () => {
            await expect(
              productDetailsPage.productSupplier(
                product.name,
                product.supplier
              ),
              `[TC_050] The supplier should be ${product.supplier}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Verify the product description",
          async () => {
            await expect(
              productDetailsPage
                .productDescription(
                  product.name,
                  product.description
                ),
              `[TC_050] The description should be ${product.description}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Verify the product weight",
          async () => {
            await expect(
              productDetailsPage.productWeight(
                product.name,
                product.weight
              ),
              `[TC_050] The weight should be ${product.weight}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Verify the product measures",
          async () => {
            await expect(
              productDetailsPage.productMeasures(
                product.name,
                product.measures
              ),
              `[TC_050] The measures should be ${product.measures}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Verify the price and currency",
          async () => {
            await expect(
              productDetailsPage.productPrice(
                product.name,
                product.price
              ),
              `[TC_050] The price should be ${product.price}`
            ).toBeVisible();

            await expect(
              productDetailsPage.productCurrency(
                product.name,
                product.currency
              ),
              `[TC_050] The currency should be ${product.currency}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Verify the availability status",
          async () => {
            await expect(
              productDetailsPage.productStatus(
                product.name,
                product.status
              ),
              `[TC_050] The availability status should be ${product.status}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Verify the product image",
          async () => {
            await expect(
              productDetailsPage.productImage,
              `[TC_050] The image associated with ${product.name} should be displayed`
            ).toBeVisible();

            const imageSource =
              (await productDetailsPage
                .productImage
                .getAttribute("src")) ?? "";

            expect(
              imageSource,
              `[TC_050] The product image should have a valid source`
            ).not.toBe("");
          }
        );
      }
    );

    test(
      "TC_051 - Verify an Available product displays an enabled Add to Cart action",
      async ({
        productCatalogPage,
        productListPage,
        productDetailsPage,
      }) => {
        const category =
          productDetailsData.flatScreenTvs;

        const product =
          category.primaryProduct;

        await test.step(
          `Open Product Details for ${product.name}`,
          async () => {
            await productCatalogPage.selectCategory(
              category.categoryName
            );

            await productListPage.selectProduct(
              product.name
            );

            await expect(
              productDetailsPage.productName(
                product.name
              ),
              `[TC_051] Product Details should display ${product.name}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Verify the product is Available",
          async () => {
            await expect(
              productDetailsPage.productStatus(
                product.name,
                product.status
              ),
              `[TC_051] The product status should be ${product.status}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Verify Add to Cart is visible and enabled",
          async () => {
            await expect(
              productDetailsPage.addToCartButton,
              `[TC_051] The ${productDetailsData.actions.addToCart} action should be visible`
            ).toBeVisible();

            await expect(
              productDetailsPage.addToCartButton,
              `[TC_051] The ${productDetailsData.actions.addToCart} action should be enabled`
            ).toBeEnabled();
          }
        );
      }
    );

    test(
      "TC_052 - Verify the category product list remains visible and the selected product remains highlighted",
      async ({
        productCatalogPage,
        productListPage,
        productDetailsPage,
      }) => {
        const category =
          productDetailsData.flatScreenTvs;

        const product =
          category.primaryProduct;

        await test.step(
          `Open Product Details for ${product.name}`,
          async () => {
            await productCatalogPage.selectCategory(
              category.categoryName
            );

            await productListPage.selectProduct(
              product.name
            );

            await expect(
              productDetailsPage.productName(
                product.name
              ),
              `[TC_052] Product Details should display ${product.name}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Verify the category product list remains visible",
          async () => {
            await expect(
              productCatalogPage.categoryHeading(
                category.categoryName
              ),
              `[TC_052] The ${category.categoryName} heading should remain visible`
            ).toBeVisible();

            await expect(
              productListPage.productRow(
                product.name
              ),
              `[TC_052] The ${category.categoryName} product list should remain visible`
            ).toBeVisible();
          }
        );

        await test.step(
          "Verify the selected product remains highlighted",
          async () => {
            await expect(
              productListPage.productRow(
                product.name
              ),
              `[TC_052] ${product.name} should remain highlighted`
            ).toHaveClass(
              /sapMLIBSelected/
            );
          }
        );
      }
    );

    test(
      "TC_053 - Verify selecting another listed product updates the Product Details view",
      async ({
        productCatalogPage,
        productListPage,
        productDetailsPage,
      }) => {
        const category =
          productDetailsData.flatScreenTvs;

        const firstProduct =
          category.primaryProduct;

        const secondProduct =
          category.secondaryProduct;

        await test.step(
          `Select ${firstProduct.name}`,
          async () => {
            await productCatalogPage.selectCategory(
              category.categoryName
            );

            await productListPage.selectProduct(
              firstProduct.name
            );

            await expect(
              productDetailsPage.productName(
                firstProduct.name
              ),
              `[TC_053] Product Details should display ${firstProduct.name}`
            ).toBeVisible();
          }
        );

        await test.step(
          `Select ${secondProduct.name}`,
          async () => {
            await productListPage.selectProduct(
              secondProduct.name
            );
          }
        );

        await test.step(
          "Verify Product Details updates to the newly selected product",
          async () => {
            await expect(
              productDetailsPage.productName(
                secondProduct.name
              ),
              `[TC_053] Product Details should display ${secondProduct.name}`
            ).toBeVisible();

            await expect(
              productDetailsPage.productName(
                firstProduct.name
              ),
              `[TC_053] Product Details should no longer display ${firstProduct.name}`
            ).not.toBeVisible();
          }
        );

        await test.step(
          "Verify the newly selected product is highlighted",
          async () => {
            await expect(
              productListPage.productRow(
                secondProduct.name
              ),
              `[TC_053] ${secondProduct.name} should be highlighted`
            ).toHaveClass(
              /sapMLIBSelected/
            );

            await expect(
              productListPage.productRow(
                firstProduct.name
              ),
              `[TC_053] ${firstProduct.name} should no longer be highlighted`
            ).not.toHaveClass(
              /sapMLIBSelected/
            );
          }
        );
      }
    );

    test(
      "TC_054 - Verify an Out of Stock product displays an enabled Add to Cart action",
      async ({
        productCatalogPage,
        productListPage,
        productDetailsPage,
      }) => {
        const category =
          productDetailsData.accessories;

        const product =
          category.outOfStockProduct;

        await test.step(
          `Open Product Details for ${product.name}`,
          async () => {
            await productCatalogPage.selectCategory(
              category.categoryName
            );

            await productListPage.selectProduct(
              product.name
            );

            await expect(
              productDetailsPage.productName(
                product.name
              ),
              `[TC_054] Product Details should display ${product.name}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Verify the product status is Out of Stock",
          async () => {
            await expect(
              productDetailsPage.productStatus(
                product.name,
                product.status
              ),
              `[TC_054] The product status should be ${product.status}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Verify Add to Cart is visible and enabled",
          async () => {
            await expect(
              productDetailsPage.addToCartButton,
              `[TC_054] The ${productDetailsData.actions.addToCart} action should be visible`
            ).toBeVisible();

            await expect(
              productDetailsPage.addToCartButton,
              `[TC_054] The ${productDetailsData.actions.addToCart} action should be enabled`
            ).toBeEnabled();
          }
        );
      }
    );

    test(
      "TC_055 - Verify a Discontinued product displays an enabled Add to Cart action",
      async ({
        productCatalogPage,
        productListPage,
        productDetailsPage,
      }) => {
        const category =
          productDetailsData.accessories;

        const product =
          category.discontinuedProduct;

        await test.step(
          `Open Product Details for ${product.name}`,
          async () => {
            await productCatalogPage.selectCategory(
              category.categoryName
            );

            await productListPage.selectProduct(
              product.name
            );

            await expect(
              productDetailsPage.productName(
                product.name
              ),
              `[TC_055] Product Details should display ${product.name}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Verify the product status is Discontinued",
          async () => {
            await expect(
              productDetailsPage.productStatus(
                product.name,
                product.status
              ),
              `[TC_055] The product status should be ${product.status}`
            ).toBeVisible();
          }
        );

        await test.step(
          "Verify Add to Cart is visible and enabled",
          async () => {
            await expect(
              productDetailsPage.addToCartButton,
              `[TC_055] The ${productDetailsData.actions.addToCart} action should be visible`
            ).toBeVisible();

            await expect(
              productDetailsPage.addToCartButton,
              `[TC_055] The ${productDetailsData.actions.addToCart} action should be enabled`
            ).toBeEnabled();
          }
        );
      }
    );
  }
);