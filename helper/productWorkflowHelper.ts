import ProductCatalogPage from "../testAssets/pages/productCatalogPage";
import ProductListPage from "../testAssets/pages/productListPage";
import ProductDetailsPage from "../testAssets/pages/productDetailsPage";
import ShoppingCartPage from "../testAssets/pages/shoppingCartPage";

export default class ProductWorkflowHelper {
    productCatalogPage: ProductCatalogPage;
    productListPage: ProductListPage;
    productDetailsPage: ProductDetailsPage;
    shoppingCartPage: ShoppingCartPage;

    constructor(
        productCatalogPage: ProductCatalogPage,
        productListPage: ProductListPage,
        productDetailsPage: ProductDetailsPage,
        shoppingCartPage: ShoppingCartPage
    ) {
        this.productCatalogPage =
            productCatalogPage;

        this.productListPage =
            productListPage;

        this.productDetailsPage =
            productDetailsPage;

        this.shoppingCartPage =
            shoppingCartPage;
    }

    async openProductFromCategory(
        categoryName: string,
        productName: string
    ): Promise<void> {
        await this.productCatalogPage
            .selectCategory(
                categoryName
            );

        await this.productListPage
            .selectProduct(
                productName
            );
    }

    async addProductFromCatalog(
        categoryName: string,
        productName: string
    ): Promise<void> {
        await this.openProductFromCategory(
            categoryName,
            productName
        );

        await this.productDetailsPage
            .addProductToCart();
    }

    async addProductQuantityFromCatalog(
        categoryName: string,
        productName: string,
        quantity: number,
        addedToCartMessage: string
    ): Promise<void> {
        if (
            !Number.isInteger(quantity) ||
            quantity < 1
        ) {
            throw new Error(
                `Product quantity must be a positive integer. Received: ${quantity}`
            );
        }

        await this.openProductFromCategory(
            categoryName,
            productName
        );

        for (
            let currentQuantity = 1;
            currentQuantity <= quantity;
            currentQuantity++
        ) {
            await this.productDetailsPage
                .addProductToCart();

            if (
                currentQuantity < quantity
            ) {
                await this.shoppingCartPage
                    .waitForAddedToCartMessageToClose(
                        addedToCartMessage
                    );
            }
        }
    }
}