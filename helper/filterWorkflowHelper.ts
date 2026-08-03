import ProductCatalogPage from "../testAssets/pages/productCatalogPage";
import ProductFiltersPage from "../testAssets/pages/productFiltersPage";

type AllFilterConfiguration = {
  availabilityGroup: string;
  availabilityOption: string;
  priceGroup: string;
  maximumPrice: number;
  supplierGroup: string;
  supplierOption: string;
};

type AvailabilityAndSupplierConfiguration = {
  availabilityGroup: string;
  availabilityOption: string;
  supplierGroup: string;
  supplierOption: string;
};

export default class FilterWorkflowHelper {
  productCatalogPage:
    ProductCatalogPage;

  productFiltersPage:
    ProductFiltersPage;

  constructor(
    productCatalogPage:
      ProductCatalogPage,
    productFiltersPage:
      ProductFiltersPage
  ) {
    this.productCatalogPage =
      productCatalogPage;

    this.productFiltersPage =
      productFiltersPage;
  }

  async openFiltersForCategory(
    categoryName: string
  ): Promise<void> {
    await this.productCatalogPage
      .selectCategory(
        categoryName
      );

    await this.productFiltersPage
      .openFilterPanel();
  }

  async configureAllFilters(
    configuration:
      AllFilterConfiguration
  ): Promise<void> {
    await this.productFiltersPage
      .openFilterGroup(
        configuration
          .availabilityGroup
      );

    await this.productFiltersPage
      .selectFilterOption(
        configuration
          .availabilityOption
      );

    await this.productFiltersPage
      .returnToMainFilterPanel();

    await this.productFiltersPage
      .openFilterGroup(
        configuration.priceGroup
      );

    await this.productFiltersPage
      .setMaximumPrice(
        configuration.maximumPrice
      );

    await this.productFiltersPage
      .returnToMainFilterPanel();

    await this.productFiltersPage
      .openFilterGroup(
        configuration.supplierGroup
      );

    await this.productFiltersPage
      .selectFilterOption(
        configuration.supplierOption
      );

    await this.productFiltersPage
      .applyFilters();
  }

  async configureAvailabilityAndSupplier(
    configuration:
      AvailabilityAndSupplierConfiguration
  ): Promise<void> {
    await this.productFiltersPage
      .openFilterGroup(
        configuration
          .availabilityGroup
      );

    await this.productFiltersPage
      .selectFilterOption(
        configuration
          .availabilityOption
      );

    await this.productFiltersPage
      .returnToMainFilterPanel();

    await this.productFiltersPage
      .openFilterGroup(
        configuration.supplierGroup
      );

    await this.productFiltersPage
      .selectFilterOption(
        configuration.supplierOption
      );

    await this.productFiltersPage
      .applyFilters();
  }
}