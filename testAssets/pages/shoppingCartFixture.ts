import { test as base, expect } from "@playwright/test";

import HomePage from "./homePage";
import ProductDetailsPage from "./productDetailsPage";
import ProductCatalogPage from "./productCatalogPage";
import CatalogSearchPage from "./catalogSearchPage";
import ProductListPage from "./productListPage";
import ProductFiltersPage from "./productFiltersPage";
import ProductComparisonPage from "./productComparisonPage";
import ShoppingCartPage from "./shoppingCartPage";
import CheckoutPage from "./checkoutPage";
import OrderCompletedPage from "./orderCompletedPage";

import ProductWorkflowHelper from "../../helper/productWorkflowHelper";
import ComparisonWorkflowHelper from "../../helper/comparisonWorkflowHelper";
import FilterWorkflowHelper from "../../helper/filterWorkflowHelper";
import CartWorkflowHelper from "../../helper/cartWorkflowHelper";
import CheckoutWorkflowHelper from "../../helper/checkoutWorkflowHelper";

type ShoppingCartFixtures = {
  homePage: HomePage;
  productDetailsPage: ProductDetailsPage;
  productCatalogPage: ProductCatalogPage;
  catalogSearchPage: CatalogSearchPage;
  productListPage: ProductListPage;
  productFiltersPage: ProductFiltersPage;
  productComparisonPage: ProductComparisonPage;
  shoppingCartPage: ShoppingCartPage;
  checkoutPage: CheckoutPage;
  orderCompletedPage: OrderCompletedPage;

  productWorkflowHelper: ProductWorkflowHelper;
  comparisonWorkflowHelper: ComparisonWorkflowHelper;
  filterWorkflowHelper: FilterWorkflowHelper;
  cartWorkflowHelper: CartWorkflowHelper;
  checkoutWorkflowHelper: CheckoutWorkflowHelper;
};

export const test = base.extend<ShoppingCartFixtures>({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },

  productDetailsPage: async ({ page }, use) => {
    const productDetailsPage = new ProductDetailsPage(page);
    await use(productDetailsPage);
  },

  productCatalogPage: async ({ page }, use) => {
    const productCatalogPage = new ProductCatalogPage(page);
    await use(productCatalogPage);
  },

  catalogSearchPage: async ({ page }, use) => {
    const catalogSearchPage = new CatalogSearchPage(page);
    await use(catalogSearchPage);
  },

  productListPage: async ({ page }, use) => {
    const productListPage = new ProductListPage(page);
    await use(productListPage);
  },

  productFiltersPage: async ({ page }, use) => {
    const productFiltersPage = new ProductFiltersPage(page);
    await use(productFiltersPage);
  },

  productComparisonPage: async ({ page }, use) => {
    const productComparisonPage = new ProductComparisonPage(page);
    await use(productComparisonPage);
  },

  shoppingCartPage: async ({ page }, use) => {
    const shoppingCartPage = new ShoppingCartPage(page);
    await use(shoppingCartPage);
  },

  checkoutPage: async ({ page }, use) => {
    const checkoutPage = new CheckoutPage(page);
    await use(checkoutPage);
  },

  orderCompletedPage: async ({ page }, use) => {
    const orderCompletedPage = new OrderCompletedPage(page);
    await use(orderCompletedPage);
  },

  productWorkflowHelper: async (
    {
      productCatalogPage,
      productListPage,
      productDetailsPage,
      shoppingCartPage,
    },
    use
  ) => {
    const productWorkflowHelper = new ProductWorkflowHelper(
      productCatalogPage,
      productListPage,
      productDetailsPage,
      shoppingCartPage
    );

    await use(productWorkflowHelper);
  },

  comparisonWorkflowHelper: async (
    { productListPage, productComparisonPage },
    use
  ) => {
    const comparisonWorkflowHelper = new ComparisonWorkflowHelper(
      productListPage,
      productComparisonPage
    );

    await use(comparisonWorkflowHelper);
  },

  filterWorkflowHelper: async (
    { productCatalogPage, productFiltersPage },
    use
  ) => {
    const filterWorkflowHelper = new FilterWorkflowHelper(
      productCatalogPage,
      productFiltersPage
    );

    await use(filterWorkflowHelper);
  },

  cartWorkflowHelper: async (
    {
      productCatalogPage,
      productDetailsPage,
      shoppingCartPage,
      productWorkflowHelper,
    },
    use
  ) => {
    const cartWorkflowHelper = new CartWorkflowHelper(
      productCatalogPage,
      productDetailsPage,
      shoppingCartPage,
      productWorkflowHelper
    );

    await use(cartWorkflowHelper);
  },

  checkoutWorkflowHelper: async ({ checkoutPage }, use) => {
    const checkoutWorkflowHelper = new CheckoutWorkflowHelper(checkoutPage);
    await use(checkoutWorkflowHelper);
  },
});

export { expect };