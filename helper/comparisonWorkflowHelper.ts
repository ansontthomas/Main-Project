import ProductListPage from "../testAssets/pages/productListPage";
import ProductComparisonPage from "../testAssets/pages/productComparisonPage";

type ComparisonProduct = {
  name: string;
  code: string;
};

export default class ComparisonWorkflowHelper {
  productListPage: ProductListPage;
  productComparisonPage:
    ProductComparisonPage;

  constructor(
    productListPage: ProductListPage,
    productComparisonPage:
      ProductComparisonPage
  ) {
    this.productListPage =
      productListPage;

    this.productComparisonPage =
      productComparisonPage;
  }

  async addProductToComparison(
    product: ComparisonProduct
  ): Promise<void> {
    await this.productListPage
      .selectCompare(
        product.name
      );

    await this.productComparisonPage
      .waitForComparisonView();

    await this.productComparisonPage
      .comparisonCard(
        product.name,
        product.code
      )
      .waitFor({
        state: "visible",
      });
  }
}