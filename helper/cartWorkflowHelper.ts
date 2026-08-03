import ProductCatalogPage from "../testAssets/pages/productCatalogPage";
import ProductDetailsPage from "../testAssets/pages/productDetailsPage";
import ShoppingCartPage from "../testAssets/pages/shoppingCartPage";
import ProductWorkflowHelper from "./productWorkflowHelper";

type CartProductQuantity = {
  name: string;
  quantity: number;
  addedToCartMessage: string;
};

export default class CartWorkflowHelper {
  productCatalogPage: ProductCatalogPage;
  productDetailsPage: ProductDetailsPage;
  shoppingCartPage: ShoppingCartPage;
  productWorkflowHelper: ProductWorkflowHelper;

  constructor(
    productCatalogPage: ProductCatalogPage,
    productDetailsPage: ProductDetailsPage,
    shoppingCartPage: ShoppingCartPage,
    productWorkflowHelper: ProductWorkflowHelper
  ) {
    this.productCatalogPage =
      productCatalogPage;

    this.productDetailsPage =
      productDetailsPage;

    this.shoppingCartPage =
      shoppingCartPage;

    this.productWorkflowHelper =
      productWorkflowHelper;
  }

  async addAvailableProductsFromSameCategory(
    categoryName: string,
    products: CartProductQuantity[]
  ): Promise<void> {
    if (products.length === 0) {
      throw new Error(
        "At least one product is required to prepare the shopping cart"
      );
    }

    for (
      let index = 0;
      index < products.length;
      index++
    ) {
      const product = products[index];

      if (index > 0) {
        await this.productCatalogPage
          .returnToCategoryList();
      }

      await this.productWorkflowHelper
        .addProductQuantityFromCatalog(
          categoryName,
          product.name,
          product.quantity,
          product.addedToCartMessage
        );

      if (index < products.length - 1) {
        await this.shoppingCartPage
          .waitForAddedToCartMessageToClose(
            product.addedToCartMessage
          );
      }
    }
  }

  async addOutOfStockProductFromCatalog(
    categoryName: string,
    productName: string,
    confirmationButtonName: string
  ): Promise<void> {
    await this.productWorkflowHelper
      .openProductFromCategory(
        categoryName,
        productName
      );

    await this.productDetailsPage
      .addProductToCart();

    await this.shoppingCartPage
      .selectDialogAction(
        confirmationButtonName
      );
  }

  async addAvailableAndOutOfStockProductsFromSameCategory(
    categoryName: string,
    availableProduct: CartProductQuantity,
    outOfStockProductName: string,
    confirmationButtonName: string
  ): Promise<void> {
    await this.addAvailableProductsFromSameCategory(
      categoryName,
      [availableProduct]
    );

    await this.shoppingCartPage
      .waitForAddedToCartMessageToClose(
        availableProduct
          .addedToCartMessage
      );

    await this.productCatalogPage
      .returnToCategoryList();

    await this.addOutOfStockProductFromCatalog(
      categoryName,
      outOfStockProductName,
      confirmationButtonName
    );
  }
}