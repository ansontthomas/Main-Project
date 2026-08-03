import {
  test,
  expect,
} from "../pages/shoppingCartFixture";

import {
    convertDisplayedPriceToNumber,
} from "../../helper/priceUtility";

import {
  productFiltersData,
} from "../testData/productFiltersData";

function expectOnlyAllowedValues(
  actualValues: string[],
  allowedValues: string[],
  assertionMessage: string
): void {
  expect(
    actualValues.length,
    `${assertionMessage}. At least one product should be displayed`
  ).toBeGreaterThan(0);

  expect(
    actualValues.every((actualValue) =>
      allowedValues.includes(actualValue)
    ),
    `${assertionMessage}. Actual values: ${actualValues.join(
      ", "
    )}`
  ).toBe(true);
}

function expectPricesWithinRange(
  displayedPrices: string[],
  minimumPrice: number,
  maximumPrice: number,
  assertionMessage: string
): void {
  expect(
    displayedPrices.length,
    `${assertionMessage}. At least one product should be displayed`
  ).toBeGreaterThan(0);

  const numericPrices = displayedPrices.map(
    convertDisplayedPriceToNumber
  );

  expect(
    numericPrices.every(
      (price) =>
        price >= minimumPrice &&
        price <= maximumPrice
    ),
    `${assertionMessage}. Actual prices: ${displayedPrices.join(
      ", "
    )}`
  ).toBe(true);
}

test.describe(
  "REQ-007 | Product Filters",
  () => {
    test.beforeEach(async ({ homePage }) => {
      await homePage.launchApplication();
    });

    test(
      "TC_056 - Verify the filter panel provides Availability, Price, and Supplier filter groups",
      async ({
        filterWorkflowHelper,
        productFiltersPage,
      }) => {
        await test.step(
          "Open the Accessories product filter panel",
          async () => {
            await filterWorkflowHelper
              .openFiltersForCategory(
                productFiltersData.categories.accessories
              );

            await expect(
              productFiltersPage.filterDialog,
              "[TC_056] The product filter panel should open"
            ).toBeVisible();
          }
        );

        await test.step(
          "Verify the Availability, Price, and Supplier filter groups",
          async () => {
            for (const groupName of [
              productFiltersData.groups
                .availability,
              productFiltersData.groups.price,
              productFiltersData.groups.supplier,
            ]) {
              await expect(
                productFiltersPage.filterGroupRow(
                  groupName
                ),
                `[TC_056] The ${groupName} filter group should be displayed`
              ).toBeVisible();
            }
          }
        );
      }
    );

    const availabilityCases = [
      {
        id: "TC_057",
        status:
          productFiltersData.availability
            .available,
      },
      {
        id: "TC_058",
        status:
          productFiltersData.availability
            .outOfStock,
      },
      {
        id: "TC_059",
        status:
          productFiltersData.availability
            .discontinued,
      },
    ];

    for (const availabilityCase of availabilityCases) {
      test(
        `${availabilityCase.id} - Verify applying the ${availabilityCase.status} condition displays only ${availabilityCase.status} products`,
        async ({
          filterWorkflowHelper,
          productFiltersPage,
          productListPage,
        }) => {
          await test.step(
            "Open the Availability filter group",
            async () => {
              await filterWorkflowHelper
                .openFiltersForCategory(
                  productFiltersData.categories.accessories
                );

              await productFiltersPage.openFilterGroup(
                productFiltersData.groups
                  .availability
              );

              await expect(
                productFiltersPage.filterDetailHeading(
                  productFiltersData.groups
                    .availability
                ),
                `[${availabilityCase.id}] The Availability filter view should be displayed`
              ).toBeVisible();
            }
          );

          await test.step(
            `Select ${availabilityCase.status}`,
            async () => {
              await productFiltersPage
                .selectFilterOption(
                  availabilityCase.status
                );

              await expect(
                productFiltersPage
                  .filterOptionCheckbox(
                    availabilityCase.status
                  ),
                `[${availabilityCase.id}] ${availabilityCase.status} should be selected`
              ).toHaveAttribute(
                "aria-checked",
                "true"
              );
            }
          );

          await test.step(
            "Apply the Availability filter",
            async () => {
              await productFiltersPage.applyFilters();

              await expect(
                productFiltersPage.filterDialog,
                `[${availabilityCase.id}] The filter panel should close after selecting OK`
              ).not.toBeVisible();
            }
          );

          await test.step(
            `Verify every displayed product is ${availabilityCase.status}`,
            async () => {
              const displayedStatuses =
                await productListPage
                  .getDisplayedProductStatuses();

              expectOnlyAllowedValues(
                displayedStatuses,
                [availabilityCase.status],
                `[${availabilityCase.id}] Every displayed product should be labelled ${availabilityCase.status}`
              );
            }
          );
        }
      );
    }

    test(
      "TC_060 - Verify applying a Price filter displays only products within the selected price range",
      async ({
        filterWorkflowHelper,
        productFiltersPage,
        productListPage,
      }) => {
        await test.step(
          "Open the Price filter group",
          async () => {
            await filterWorkflowHelper
              .openFiltersForCategory(
                productFiltersData.categories.accessories
              );

            await productFiltersPage.openFilterGroup(
              productFiltersData.groups.price
            );

            await expect(
              productFiltersPage.filterDetailHeading(
                productFiltersData.groups.price
              ),
              "[TC_060] The Price filter view should be displayed"
            ).toBeVisible();

            await expect(
              productFiltersPage.minimumPriceHandle,
              "[TC_060] The minimum-price handle should be displayed"
            ).toBeVisible();

            await expect(
              productFiltersPage.maximumPriceHandle,
              "[TC_060] The maximum-price handle should be displayed"
            ).toBeVisible();
          }
        );

        await test.step(
          "Move the maximum-price handle to 2050",
          async () => {
            await productFiltersPage.setMaximumPrice(
              productFiltersData.price
                .selectedMaximum
            );

            await productFiltersPage
              .hoverMaximumPriceHandle();

            await expect(
              productFiltersPage.maximumPriceHandle,
              "[TC_060] The maximum-price value should be 2050"
            ).toHaveAttribute(
              "aria-valuenow",
              String(
                productFiltersData.price
                  .selectedMaximum
              )
            );

            await expect(
              productFiltersPage.maximumPriceHandle,
              "[TC_060] The maximum-price tooltip should display 2050"
            ).toHaveAttribute(
              "title",
              String(
                productFiltersData.price
                  .selectedMaximum
              )
            );
          }
        );

        await test.step(
          "Apply the Price filter",
          async () => {
            await productFiltersPage.applyFilters();

            await expect(
              productFiltersPage.activeFilterHeading,
              "[TC_060] The applied price range should be displayed"
            ).toHaveText(
              productFiltersData
                .activeFilterHeadings.priceOnly
            );
          }
        );

        await test.step(
          "Verify every displayed price is within 0 to 2050",
          async () => {
            const displayedPrices =
              await productListPage
                .getDisplayedProductPrices();

            expectPricesWithinRange(
              displayedPrices,
              productFiltersData.price.minimum,
              productFiltersData.price
                .selectedMaximum,
              "[TC_060] Every product price should be within the applied range"
            );
          }
        );
      }
    );

    test(
      "TC_061 - Verify applying a Supplier filter displays only products from the selected supplier",
      async ({
        filterWorkflowHelper,
        productFiltersPage,
        productListPage,
      }) => {
        await test.step(
          "Open the Supplier filter group",
          async () => {
            await filterWorkflowHelper
              .openFiltersForCategory(
                productFiltersData.categories.accessories
              );

            await productFiltersPage.openFilterGroup(
              productFiltersData.groups.supplier
            );

            await expect(
              productFiltersPage.filterDetailHeading(
                productFiltersData.groups
                  .supplier
              ),
              "[TC_061] The Supplier filter view should be displayed"
            ).toBeVisible();
          }
        );

        await test.step(
          "Select Titanium",
          async () => {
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
              "[TC_061] Titanium should be selected"
            ).toHaveAttribute(
              "aria-checked",
              "true"
            );
          }
        );

        await test.step(
          "Apply the Supplier filter",
          async () => {
            await productFiltersPage.applyFilters();
          }
        );

        await test.step(
          "Verify every displayed supplier is Titanium",
          async () => {
            const displayedSuppliers =
              await productListPage
                .getDisplayedProductSuppliers();

            expectOnlyAllowedValues(
              displayedSuppliers,
              [
                productFiltersData.suppliers
                  .titanium,
              ],
              "[TC_061] Every displayed product should have Titanium as its supplier"
            );
          }
        );
      }
    );

    test(
      "TC_062 - Verify selecting multiple Availability values displays products matching the selected conditions",
      async ({
        filterWorkflowHelper,
        productFiltersPage,
        productListPage,
      }) => {
        const selectedStatuses = [
          productFiltersData.availability.available,
          productFiltersData.availability
            .outOfStock,
        ];

        await test.step(
          "Open the Availability filter group",
          async () => {
            await filterWorkflowHelper
              .openFiltersForCategory(
                productFiltersData.categories.accessories
              );

            await productFiltersPage.openFilterGroup(
              productFiltersData.groups
                .availability
            );
          }
        );

        await test.step(
          "Select Available and Out of Stock",
          async () => {
            for (const status of selectedStatuses) {
              await productFiltersPage
                .selectFilterOption(status);

              await expect(
                productFiltersPage
                  .filterOptionCheckbox(status),
                `[TC_062] ${status} should be selected`
              ).toHaveAttribute(
                "aria-checked",
                "true"
              );
            }
          }
        );

        await test.step(
          "Apply both Availability conditions",
          async () => {
            await productFiltersPage.applyFilters();
          }
        );

        await test.step(
          "Verify every status is Available or Out of Stock",
          async () => {
            const displayedStatuses =
              await productListPage
                .getDisplayedProductStatuses();

            expectOnlyAllowedValues(
              displayedStatuses,
              selectedStatuses,
              "[TC_062] Every displayed status should match one of the selected Availability conditions"
            );
          }
        );
      }
    );

    test(
      "TC_063 - Verify selecting multiple Supplier values displays products from the selected suppliers",
      async ({
        filterWorkflowHelper,
        productFiltersPage,
        productListPage,
      }) => {
        const selectedSuppliers = [
          productFiltersData.suppliers.titanium,
          productFiltersData.suppliers.technocom,
        ];

        await test.step(
          "Open the Supplier filter group",
          async () => {
            await filterWorkflowHelper
              .openFiltersForCategory(
                productFiltersData.categories.accessories
              );

            await productFiltersPage.openFilterGroup(
              productFiltersData.groups.supplier
            );
          }
        );

        await test.step(
          "Select Titanium and Technocom",
          async () => {
            for (const supplier of selectedSuppliers) {
              await productFiltersPage
                .selectFilterOption(supplier);

              await expect(
                productFiltersPage
                  .filterOptionCheckbox(supplier),
                `[TC_063] ${supplier} should be selected`
              ).toHaveAttribute(
                "aria-checked",
                "true"
              );
            }
          }
        );

        await test.step(
          "Apply both Supplier conditions",
          async () => {
            await productFiltersPage.applyFilters();
          }
        );

        await test.step(
          "Verify every product belongs to Titanium or Technocom",
          async () => {
            const displayedSuppliers =
              await productListPage
                .getDisplayedProductSuppliers();

            expectOnlyAllowedValues(
              displayedSuppliers,
              selectedSuppliers,
              "[TC_063] Every displayed supplier should match one of the selected Supplier conditions"
            );
          }
        );
      }
    );

    test(
      "TC_064 - Verify combining Availability and Price filters displays products matching both conditions",
      async ({
        filterWorkflowHelper,
        productFiltersPage,
        productListPage,
      }) => {
        await test.step(
          "Select the Available condition",
          async () => {
            await filterWorkflowHelper
              .openFiltersForCategory(
                productFiltersData.categories.accessories
              );

            await productFiltersPage.openFilterGroup(
              productFiltersData.groups
                .availability
            );

            await productFiltersPage
              .selectFilterOption(
                productFiltersData.availability
                  .available
              );

            await productFiltersPage
              .returnToMainFilterPanel();
          }
        );

        await test.step(
          "Set the maximum Price to 2050",
          async () => {
            await productFiltersPage.openFilterGroup(
              productFiltersData.groups.price
            );

            await productFiltersPage.setMaximumPrice(
              productFiltersData.price
                .selectedMaximum
            );

            await productFiltersPage
              .hoverMaximumPriceHandle();

            await expect(
              productFiltersPage.maximumPriceHandle,
              "[TC_064] The Price tooltip should display 2050"
            ).toHaveAttribute(
              "title",
              String(
                productFiltersData.price
                  .selectedMaximum
              )
            );
          }
        );

        await test.step(
          "Apply the Availability and Price filters",
          async () => {
            await productFiltersPage.applyFilters();

            await expect(
              productFiltersPage.activeFilterHeading,
              "[TC_064] Availability should be indicated as active"
            ).toContainText(
              productFiltersData.groups
                .availability
            );

            await expect(
              productFiltersPage.activeFilterHeading,
              "[TC_064] The applied price range should be indicated"
            ).toContainText(
              productFiltersData.price
                .appliedRange
            );
          }
        );

        await test.step(
          "Verify every product is Available and priced within the selected range",
          async () => {
            const statuses =
              await productListPage
                .getDisplayedProductStatuses();

            const prices =
              await productListPage
                .getDisplayedProductPrices();

            expectOnlyAllowedValues(
              statuses,
              [
                productFiltersData.availability
                  .available,
              ],
              "[TC_064] Every displayed product should be Available"
            );

            expectPricesWithinRange(
              prices,
              productFiltersData.price.minimum,
              productFiltersData.price
                .selectedMaximum,
              "[TC_064] Every displayed price should be within the selected range"
            );
          }
        );
      }
    );

    test(
      "TC_065 - Verify combining Availability and Supplier filters displays products matching both conditions",
      async ({
        filterWorkflowHelper,
        productFiltersPage,
        productListPage,
      }) => {
        await test.step(
          "Select Available and Titanium",
          async () => {
            await filterWorkflowHelper
              .openFiltersForCategory(
                productFiltersData.categories.accessories
              );

            await productFiltersPage.openFilterGroup(
              productFiltersData.groups
                .availability
            );

            await productFiltersPage
              .selectFilterOption(
                productFiltersData.availability
                  .available
              );

            await productFiltersPage
              .returnToMainFilterPanel();

            await productFiltersPage.openFilterGroup(
              productFiltersData.groups.supplier
            );

            await productFiltersPage
              .selectFilterOption(
                productFiltersData.suppliers
                  .titanium
              );
          }
        );

        await test.step(
          "Apply the Availability and Supplier filters",
          async () => {
            await productFiltersPage.applyFilters();
          }
        );

        await test.step(
          "Verify every product is Available and supplied by Titanium",
          async () => {
            const statuses =
              await productListPage
                .getDisplayedProductStatuses();

            const suppliers =
              await productListPage
                .getDisplayedProductSuppliers();

            expectOnlyAllowedValues(
              statuses,
              [
                productFiltersData.availability
                  .available,
              ],
              "[TC_065] Every displayed product should be Available"
            );

            expectOnlyAllowedValues(
              suppliers,
              [
                productFiltersData.suppliers
                  .titanium,
              ],
              "[TC_065] Every displayed product should be supplied by Titanium"
            );
          }
        );
      }
    );

    test(
      "TC_066 - Verify combining Price and Supplier filters displays products matching both conditions",
      async ({
        filterWorkflowHelper,
        productFiltersPage,
        productListPage,
      }) => {
        await test.step(
          "Set the maximum Price to 2050",
          async () => {
            await filterWorkflowHelper
              .openFiltersForCategory(
                productFiltersData.categories.accessories
              );

            await productFiltersPage.openFilterGroup(
              productFiltersData.groups.price
            );

            await productFiltersPage.setMaximumPrice(
              productFiltersData.price
                .selectedMaximum
            );

            await productFiltersPage
              .hoverMaximumPriceHandle();

            await expect(
              productFiltersPage.maximumPriceHandle,
              "[TC_066] The Price tooltip should display 2050"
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
          "Select Titanium and apply both filters",
          async () => {
            await productFiltersPage.openFilterGroup(
              productFiltersData.groups.supplier
            );

            await productFiltersPage
              .selectFilterOption(
                productFiltersData.suppliers
                  .titanium
              );

            await productFiltersPage.applyFilters();
          }
        );

        await test.step(
          "Verify every product matches the Price and Supplier conditions",
          async () => {
            const prices =
              await productListPage
                .getDisplayedProductPrices();

            const suppliers =
              await productListPage
                .getDisplayedProductSuppliers();

            expectPricesWithinRange(
              prices,
              productFiltersData.price.minimum,
              productFiltersData.price
                .selectedMaximum,
              "[TC_066] Every displayed price should be within the selected range"
            );

            expectOnlyAllowedValues(
              suppliers,
              [
                productFiltersData.suppliers
                  .titanium,
              ],
              "[TC_066] Every displayed product should be supplied by Titanium"
            );
          }
        );
      }
    );

    test(
      "TC_067 - Verify combining Availability, Price, and Supplier filters displays products matching all conditions",
      async ({
        filterWorkflowHelper,
        productListPage,
      }) => {
        await test.step(
          "Configure Availability, Price, and Supplier filters",
          async () => {
            await filterWorkflowHelper
              .openFiltersForCategory(
                productFiltersData.categories.accessories
              );

            await filterWorkflowHelper
              .configureAllFilters({
                availabilityGroup:
                  productFiltersData.groups.availability,
                availabilityOption:
                  productFiltersData.availability.available,
                priceGroup:
                  productFiltersData.groups.price,
                maximumPrice:
                  productFiltersData.price.selectedMaximum,
                supplierGroup:
                  productFiltersData.groups.supplier,
                supplierOption:
                  productFiltersData.suppliers.titanium,
              });
          }
        );

        await test.step(
          "Verify every displayed product matches all applied conditions",
          async () => {
            const statuses =
              await productListPage
                .getDisplayedProductStatuses();

            const prices =
              await productListPage
                .getDisplayedProductPrices();

            const suppliers =
              await productListPage
                .getDisplayedProductSuppliers();

            expectOnlyAllowedValues(
              statuses,
              [
                productFiltersData.availability
                  .available,
              ],
              "[TC_067] Every displayed product should be Available"
            );

            expectPricesWithinRange(
              prices,
              productFiltersData.price.minimum,
              productFiltersData.price
                .selectedMaximum,
              "[TC_067] Every displayed price should be within the applied range"
            );

            expectOnlyAllowedValues(
              suppliers,
              [
                productFiltersData.suppliers
                  .titanium,
              ],
              "[TC_067] Every displayed product should be supplied by Titanium"
            );
          }
        );
      }
    );

    test(
      "TC_068 - Verify the product list visibly indicates all active filter groups",
      async ({
        filterWorkflowHelper,
        productFiltersPage,
      }) => {
        await test.step(
          "Apply Availability, Price, and Supplier filters",
          async () => {
            await filterWorkflowHelper
              .openFiltersForCategory(
                productFiltersData.categories.accessories
              );

            await filterWorkflowHelper
              .configureAllFilters({
                availabilityGroup:
                  productFiltersData.groups.availability,
                availabilityOption:
                  productFiltersData.availability.available,
                priceGroup:
                  productFiltersData.groups.price,
                maximumPrice:
                  productFiltersData.price.selectedMaximum,
                supplierGroup:
                  productFiltersData.groups.supplier,
                supplierOption:
                  productFiltersData.suppliers.titanium,
              });
          }
        );

        await test.step(
          "Verify all active filter groups are indicated",
          async () => {
            await expect(
              productFiltersPage.activeFilterHeading,
              "[TC_068] The product list should indicate Availability, Supplier, and Price filters"
            ).toHaveText(
              productFiltersData
                .activeFilterHeadings.allFilters
            );
          }
        );
      }
    );

    test(
      "TC_069 - Verify cancelling unapplied filter changes leaves the product list unchanged",
      async ({
        productCatalogPage,
        productFiltersPage,
        productListPage,
      }) => {
        let originalProductNames: string[] = [];

        await test.step(
          "Record the unfiltered Accessories product list",
          async () => {
            await productCatalogPage.selectCategory(
              productFiltersData.categories
                .accessories
            );

            originalProductNames =
              await productListPage
                .getDisplayedProductNames();
            expect(
              originalProductNames.length,
              "[TC_069] The initial unfiltered Accessories list should contain products"
            ).toBeGreaterThan(0);
          }
        );

        await test.step(
          "Select Available and cancel the pending change",
          async () => {
            await productFiltersPage.openFilterPanel();

            await productFiltersPage.openFilterGroup(
              productFiltersData.groups
                .availability
            );

            await productFiltersPage
              .selectFilterOption(
                productFiltersData.availability
                  .available
              );

            await productFiltersPage
              .cancelFilterChanges();
          }
        );

        await test.step(
          "Verify the product list remains unchanged",
          async () => {
            const currentProductNames =
              await productListPage
                .getDisplayedProductNames();

            expect(
              currentProductNames,
              "[TC_069] Cancelling should leave the product list unchanged"
            ).toEqual(originalProductNames);

            await expect(
              productFiltersPage.activeFilterHeading,
              "[TC_069] No active-filter indication should be displayed"
            ).not.toBeVisible();
          }
        );
      }
    );

    test(
      "TC_070 - Verify Reset clears all applied filters and restores the unfiltered product list",
      async ({
        filterWorkflowHelper,
        productCatalogPage,
        productFiltersPage,
        productListPage,
      }) => {
        let unfilteredProductNames: string[] = [];

        await test.step(
          "Record the normal Accessories product list",
          async () => {
            await productCatalogPage.selectCategory(
              productFiltersData.categories
                .accessories
            );

            unfilteredProductNames =
              await productListPage
                .getDisplayedProductNames();
          }
        );

        await test.step(
          "Apply Availability, Price, and Supplier filters",
          async () => {
            await productFiltersPage.openFilterPanel();

            await filterWorkflowHelper
              .configureAllFilters({
                availabilityGroup:
                  productFiltersData.groups.availability,
                availabilityOption:
                  productFiltersData.availability.available,
                priceGroup:
                  productFiltersData.groups.price,
                maximumPrice:
                  productFiltersData.price.selectedMaximum,
                supplierGroup:
                  productFiltersData.groups.supplier,
                supplierOption:
                  productFiltersData.suppliers.titanium,
              });
          }
        );

        await test.step(
          "Reopen the filter panel and return to the main panel",
          async () => {
            await productFiltersPage.openFilterPanel();

            await expect(
              productFiltersPage.filterDetailHeading(
                productFiltersData.groups
                  .supplier
              ),
              "[TC_070] The last-used Supplier filter group should reopen"
            ).toBeVisible();

            await productFiltersPage
              .returnToMainFilterPanel();

            for (const groupName of [
              productFiltersData.groups
                .availability,
              productFiltersData.groups.price,
              productFiltersData.groups.supplier,
            ]) {
              await expect(
                productFiltersPage.filterGroupCounter(
                  groupName
                ),
                `[TC_070] ${groupName} should display an applied-condition count of 1`
              ).toHaveText("1");
            }
          }
        );

        await test.step(
          "Reset all applied filters",
          async () => {
            await productFiltersPage.resetAllFilters();

            for (const groupName of [
              productFiltersData.groups
                .availability,
              productFiltersData.groups.price,
              productFiltersData.groups.supplier,
            ]) {
              expect(
                await productFiltersPage
                  .filterGroupCounter(groupName)
                  .count(),
                `[TC_070] The ${groupName} applied-condition count should be removed`
              ).toBe(0);
            }

            await productFiltersPage.applyFilters();
          }
        );

        await test.step(
          "Verify the normal unfiltered product list is restored",
          async () => {
            const restoredProductNames =
              await productListPage
                .getDisplayedProductNames();

            expect(
              restoredProductNames,
              "[TC_070] Reset should restore the unfiltered Accessories product list"
            ).toEqual(unfilteredProductNames);

            await expect(
              productFiltersPage.activeFilterHeading,
              "[TC_070] No active-filter indication should remain"
            ).not.toBeVisible();
          }
        );
      }
    );

    test(
      "TC_071 - Verify filter conditions with no matching products display the No products found state",
      async ({
        filterWorkflowHelper,
        productFiltersPage,
        productListPage,
      }) => {
        await test.step(
          "Apply Out of Stock to Flat Screen TVs",
          async () => {
            await filterWorkflowHelper
              .openFiltersForCategory(
                productFiltersData.categories.flatScreenTvs
              );

            await productFiltersPage.openFilterGroup(
              productFiltersData.groups
                .availability
            );

            await productFiltersPage
              .selectFilterOption(
                productFiltersData.availability
                  .outOfStock
              );

            await productFiltersPage.applyFilters();
          }
        );

        await test.step(
          "Verify the No products found state",
          async () => {
            await expect(
              productListPage.noProductsFoundMessage,
              "[TC_071] No products found should be displayed"
            ).toBeVisible();

            expect(
              await productListPage
                .getDisplayedProductCount(),
              "[TC_071] No actual product entries should be displayed"
            ).toBe(0);
          }
        );
      }
    );

    test(
      "TC_072 - Verify Select All selection and clearing behaviour within the Availability filter group",
      async ({
        filterWorkflowHelper,
        productFiltersPage,
      }) => {
        await test.step(
          "Open the Availability filter group",
          async () => {
            await filterWorkflowHelper
              .openFiltersForCategory(
                productFiltersData.categories.accessories
              );

            await productFiltersPage.openFilterGroup(
              productFiltersData.groups
                .availability
            );
          }
        );

        await test.step(
          "Select all Availability conditions",
          async () => {
            await productFiltersPage.toggleSelectAll();

            await expect(
              productFiltersPage.selectAllCheckbox,
              "[TC_072] Select All should be selected"
            ).toHaveAttribute(
              "aria-checked",
              "true"
            );

            for (const status of productFiltersData
              .availability.allValues) {
              await expect(
                productFiltersPage
                  .filterOptionCheckbox(status),
                `[TC_072] ${status} should be selected`
              ).toHaveAttribute(
                "aria-checked",
                "true"
              );
            }
          }
        );

        await test.step(
          "Clear Out of Stock and verify Select All is cleared",
          async () => {
            await productFiltersPage
              .selectFilterOption(
                productFiltersData.availability
                  .outOfStock
              );

            await expect(
              productFiltersPage
                .filterOptionCheckbox(
                  productFiltersData.availability
                    .outOfStock
                ),
              "[TC_072] Out of Stock should be unselected"
            ).toHaveAttribute(
              "aria-checked",
              "false"
            );

            await expect(
              productFiltersPage.selectAllCheckbox,
              "[TC_072] Select All should be unselected"
            ).toHaveAttribute(
              "aria-checked",
              "false"
            );
          }
        );

        await test.step(
          "Select all conditions again and then clear Select All",
          async () => {
            await productFiltersPage.toggleSelectAll();

            for (const status of productFiltersData
              .availability.allValues) {
              await expect(
                productFiltersPage
                  .filterOptionCheckbox(status),
                `[TC_072] ${status} should be selected again`
              ).toHaveAttribute(
                "aria-checked",
                "true"
              );
            }

            await productFiltersPage.toggleSelectAll();

            await expect(
              productFiltersPage.selectAllCheckbox,
              "[TC_072] Select All should be unselected after clearing it"
            ).toHaveAttribute(
              "aria-checked",
              "false"
            );

            for (const status of productFiltersData
              .availability.allValues) {
              await expect(
                productFiltersPage
                  .filterOptionCheckbox(status),
                `[TC_072] ${status} should be unselected`
              ).toHaveAttribute(
                "aria-checked",
                "false"
              );
            }
          }
        );
      }
    );

    test(
      "TC_073 - Verify Select All selection and clearing behaviour within the Supplier filter group",
      async ({
        filterWorkflowHelper,
        productFiltersPage,
      }) => {
        await test.step(
          "Open the Supplier filter group",
          async () => {
            await filterWorkflowHelper
              .openFiltersForCategory(
                productFiltersData.categories.accessories
              );

            await productFiltersPage.openFilterGroup(
              productFiltersData.groups.supplier
            );
          }
        );

        await test.step(
          "Select all Supplier conditions",
          async () => {
            await productFiltersPage.toggleSelectAll();

            await expect(
              productFiltersPage.selectAllCheckbox,
              "[TC_073] Select All should be selected"
            ).toHaveAttribute(
              "aria-checked",
              "true"
            );

            for (const supplier of productFiltersData
              .suppliers.allValues) {
              await expect(
                productFiltersPage
                  .filterOptionCheckbox(supplier),
                `[TC_073] ${supplier} should be selected`
              ).toHaveAttribute(
                "aria-checked",
                "true"
              );
            }
          }
        );

        await test.step(
          "Clear Titanium and verify Select All is cleared",
          async () => {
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
              "[TC_073] Titanium should be unselected"
            ).toHaveAttribute(
              "aria-checked",
              "false"
            );

            await expect(
              productFiltersPage.selectAllCheckbox,
              "[TC_073] Select All should be unselected"
            ).toHaveAttribute(
              "aria-checked",
              "false"
            );
          }
        );

        await test.step(
          "Select every Supplier again and then clear Select All",
          async () => {
            await productFiltersPage.toggleSelectAll();

            for (const supplier of productFiltersData
              .suppliers.allValues) {
              await expect(
                productFiltersPage
                  .filterOptionCheckbox(supplier),
                `[TC_073] ${supplier} should be selected again`
              ).toHaveAttribute(
                "aria-checked",
                "true"
              );
            }

            await productFiltersPage.toggleSelectAll();

            for (const supplier of productFiltersData
              .suppliers.allValues) {
              await expect(
                productFiltersPage
                  .filterOptionCheckbox(supplier),
                `[TC_073] ${supplier} should be unselected`
              ).toHaveAttribute(
                "aria-checked",
                "false"
              );
            }
          }
        );
      }
    );

    test(
      "TC_074 - Verify searching within the Supplier filter group displays matching supplier values",
      async ({
        filterWorkflowHelper,
        productFiltersPage,
      }) => {
        await test.step(
          "Open the Supplier filter group",
          async () => {
            await filterWorkflowHelper
              .openFiltersForCategory(
                productFiltersData.categories.accessories
              );

            await productFiltersPage.openFilterGroup(
              productFiltersData.groups.supplier
            );

            await expect(
              productFiltersPage
                .supplierSearchField,
              "[TC_074] The Supplier search field should be available"
            ).toBeVisible();
          }
        );

        await test.step(
          "Search for Titanium",
          async () => {
            await productFiltersPage
              .enterSupplierSearch(
                productFiltersData.suppliers
                  .titanium
              );

            await expect(
              productFiltersPage
                .supplierSearchField,
              "[TC_074] The Supplier search field should contain Titanium"
            ).toHaveValue(
              productFiltersData.suppliers
                .titanium
            );

            const displayedSuppliers =
              await productFiltersPage
                .getVisibleFilterOptionNames();

            expect(
              displayedSuppliers,
              "[TC_074] Only Titanium should be displayed"
            ).toEqual([
              productFiltersData.suppliers
                .titanium,
            ]);
          }
        );

        await test.step(
          "Clear the Supplier search",
          async () => {
            await productFiltersPage
              .clearSupplierSearch();

            await expect(
              productFiltersPage
                .supplierSearchField,
              "[TC_074] The Supplier search field should be empty"
            ).toHaveValue("");

            const restoredSuppliers =
              await productFiltersPage
                .getVisibleFilterOptionNames();

            expect(
              restoredSuppliers,
              "[TC_074] The complete Supplier list should be restored"
            ).toEqual(
              productFiltersData.suppliers
                .allValues
            );
          }
        );
      }
    );

    test(
      "TC_075 - Verify a product priced at the selected minimum boundary is included in the filtered results",
      async ({
        filterWorkflowHelper,
        productFiltersPage,
        productListPage,
      }) => {
        await test.step(
          "Apply the Price range 0 to 2050",
          async () => {
            await filterWorkflowHelper
              .openFiltersForCategory(
                productFiltersData.categories.accessories
              );

            await productFiltersPage.openFilterGroup(
              productFiltersData.groups.price
            );

            await expect(
              productFiltersPage.minimumPriceHandle,
              "[TC_075] The minimum value should remain 0"
            ).toHaveAttribute(
              "aria-valuenow",
              String(
                productFiltersData.price.minimum
              )
            );

            await productFiltersPage.setMaximumPrice(
              productFiltersData.price
                .selectedMaximum
            );

            await productFiltersPage
              .hoverMaximumPriceHandle();

            await expect(
              productFiltersPage.maximumPriceHandle,
              "[TC_075] The maximum-price tooltip should display 2050"
            ).toHaveAttribute(
              "title",
              String(
                productFiltersData.price
                  .selectedMaximum
              )
            );

            await productFiltersPage.applyFilters();
          }
        );

        await test.step(
          "Verify Flyer is included at the minimum boundary",
          async () => {
            const boundaryProduct =
              productFiltersData.boundaryProduct;

            await expect(
              productListPage.productRow(
                boundaryProduct.name
              ),
              "[TC_075] Flyer should be displayed in the filtered results"
            ).toBeVisible();

            await expect(
              productListPage.productPrice(
                boundaryProduct.name,
                boundaryProduct.price
              ),
              "[TC_075] Flyer should have a displayed price of 0,00"
            ).toBeVisible();

            await expect(
              productListPage.productCurrency(
                boundaryProduct.name,
                boundaryProduct.currency
              ),
              "[TC_075] Flyer should display EUR as its currency"
            ).toBeVisible();
          }
        );
      }
    );

    test(
      "TC_076 - Verify reopening the filter panel retains the applied filter selections",
      async ({
        filterWorkflowHelper,
        productFiltersPage,
      }) => {
        await test.step(
          "Apply Availability, Price, and Supplier filters",
          async () => {
            await filterWorkflowHelper
              .openFiltersForCategory(
                productFiltersData.categories.accessories
              );

            await filterWorkflowHelper
              .configureAllFilters({
                availabilityGroup:
                  productFiltersData.groups.availability,
                availabilityOption:
                  productFiltersData.availability.available,
                priceGroup:
                  productFiltersData.groups.price,
                maximumPrice:
                  productFiltersData.price.selectedMaximum,
                supplierGroup:
                  productFiltersData.groups.supplier,
                supplierOption:
                  productFiltersData.suppliers.titanium,
              });
          }
        );

        await test.step(
          "Reopen the Supplier filter group and verify Titanium is retained",
          async () => {
            await productFiltersPage.openFilterPanel();

            await expect(
              productFiltersPage.filterDetailHeading(
                productFiltersData.groups
                  .supplier
              ),
              "[TC_076] The Supplier filter group should reopen"
            ).toBeVisible();

            await expect(
              productFiltersPage
                .filterOptionCheckbox(
                  productFiltersData.suppliers
                    .titanium
                ),
              "[TC_076] Titanium should remain selected"
            ).toHaveAttribute(
              "aria-checked",
              "true"
            );
          }
        );

        await test.step(
          "Verify the active-filter counters",
          async () => {
            await productFiltersPage
              .returnToMainFilterPanel();

            for (const groupName of [
              productFiltersData.groups
                .availability,
              productFiltersData.groups.price,
              productFiltersData.groups.supplier,
            ]) {
              await expect(
                productFiltersPage.filterGroupCounter(
                  groupName
                ),
                `[TC_076] ${groupName} should display a retained count of 1`
              ).toHaveText("1");
            }
          }
        );

        await test.step(
          "Verify the retained Availability condition",
          async () => {
            await productFiltersPage.openFilterGroup(
              productFiltersData.groups
                .availability
            );

            await expect(
              productFiltersPage
                .filterOptionCheckbox(
                  productFiltersData.availability
                    .available
                ),
              "[TC_076] Available should remain selected"
            ).toHaveAttribute(
              "aria-checked",
              "true"
            );

            await productFiltersPage
              .returnToMainFilterPanel();
          }
        );

        await test.step(
          "Verify the retained Price value",
          async () => {
            await productFiltersPage.openFilterGroup(
              productFiltersData.groups.price
            );

            await productFiltersPage
              .hoverMaximumPriceHandle();

            await expect(
              productFiltersPage.maximumPriceHandle,
              "[TC_076] The retained maximum-price tooltip should display 2050"
            ).toHaveAttribute(
              "title",
              String(
                productFiltersData.price
                  .selectedMaximum
              )
            );

            await expect(
              productFiltersPage.maximumPriceHandle,
              "[TC_076] The retained maximum-price value should be 2050"
            ).toHaveAttribute(
              "aria-valuenow",
              String(
                productFiltersData.price
                  .selectedMaximum
              )
            );
          }
        );
      }
    );

    test(
      "TC_077 - Verify the selected price value is displayed in a tooltip while adjusting the price-range slider",
      async ({
        filterWorkflowHelper,
        productFiltersPage,
      }) => {
        await test.step(
          "Open the Price filter group",
          async () => {
            await filterWorkflowHelper
              .openFiltersForCategory(
                productFiltersData.categories.accessories
              );

            await productFiltersPage.openFilterGroup(
              productFiltersData.groups.price
            );

            await expect(
              productFiltersPage.maximumPriceHandle,
              "[TC_077] The maximum-price handle should start at 5000"
            ).toHaveAttribute(
              "aria-valuenow",
              String(
                productFiltersData.price
                  .defaultMaximum
              )
            );
          }
        );

        await test.step(
          "Move the maximum-price handle to 2050",
          async () => {
            await productFiltersPage.setMaximumPrice(
              productFiltersData.price
                .selectedMaximum
            );

            await productFiltersPage
              .hoverMaximumPriceHandle();
          }
        );

        await test.step(
          "Verify the tooltip displays 2050",
          async () => {
            await expect(
              productFiltersPage.maximumPriceHandle,
              "[TC_077] The selected maximum-price value should be 2050"
            ).toHaveAttribute(
              "aria-valuenow",
              String(
                productFiltersData.price
                  .selectedMaximum
              )
            );

            await expect(
              productFiltersPage.maximumPriceHandle,
              "[TC_077] The maximum-price tooltip should display 2050"
            ).toHaveAttribute(
              "title",
              String(
                productFiltersData.price
                  .selectedMaximum
              )
            );
          }
        );
      }
    );

    test(
      "TC_078 - Verify Reset inside one filter group retains the other applied filter condition",
      async ({
        filterWorkflowHelper,
        productFiltersPage,
        productListPage,
      }) => {
        test.info().annotations.push({
          type: "defect",
          description:
            "BUG_005 - Reset inside Availability incorrectly clears the Supplier filter",
        });

        await test.step(
          "Apply Available and Titanium filters",
          async () => {
            await filterWorkflowHelper
              .openFiltersForCategory(
                productFiltersData.categories.accessories
              );

            await filterWorkflowHelper
              .configureAvailabilityAndSupplier({
                availabilityGroup:
                  productFiltersData.groups.availability,
                availabilityOption:
                  productFiltersData.availability.available,
                supplierGroup:
                  productFiltersData.groups.supplier,
                supplierOption:
                  productFiltersData.suppliers.titanium,
              });

            await expect(
              productFiltersPage.activeFilterHeading,
              "[TC_078] Availability and Supplier should be active"
            ).toHaveText(
              productFiltersData
                .activeFilterHeadings
                .availabilityAndSupplier
            );
          }
        );

        await test.step(
          "Reopen the Supplier filter and verify Titanium is retained",
          async () => {
            await productFiltersPage.openFilterPanel();

            await expect(
              productFiltersPage.filterDetailHeading(
                productFiltersData.groups
                  .supplier
              ),
              "[TC_078] The Supplier filter group should reopen"
            ).toBeVisible();

            await expect(
              productFiltersPage
                .filterOptionCheckbox(
                  productFiltersData.suppliers
                    .titanium
                ),
              "[TC_078] Titanium should remain selected"
            ).toHaveAttribute(
              "aria-checked",
              "true"
            );

            await productFiltersPage
              .returnToMainFilterPanel();
          }
        );

        await test.step(
          "Verify Availability and Supplier each have an applied count of 1",
          async () => {
            await expect(
              productFiltersPage.filterGroupCounter(
                productFiltersData.groups
                  .availability
              ),
              "[TC_078] Availability should display Counter 1"
            ).toHaveText("1");

            await expect(
              productFiltersPage.filterGroupCounter(
                productFiltersData.groups
                  .supplier
              ),
              "[TC_078] Supplier should display Counter 1"
            ).toHaveText("1");
          }
        );

        await test.step(
          "Reset only the Availability filter group",
          async () => {
            await productFiltersPage.openFilterGroup(
              productFiltersData.groups
                .availability
            );

            await expect(
              productFiltersPage
                .filterOptionCheckbox(
                  productFiltersData.availability
                    .available
                ),
              "[TC_078] Available should initially be selected"
            ).toHaveAttribute(
              "aria-checked",
              "true"
            );

            await productFiltersPage
              .resetCurrentFilterGroup();
          }
        );

        await test.step(
          "Verify only the Availability condition is cleared",
          async () => {
            expect.soft(
              await productFiltersPage
                .filterGroupCounter(
                  productFiltersData.groups
                    .availability
                )
                .count(),
              "[TC_078] The Availability counter should be removed"
            ).toBe(0);

            expect.soft(
              await productFiltersPage
                .filterGroupCounter(
                  productFiltersData.groups
                    .supplier
                )
                .count(),
              "[TC_078] BUG_005: The Supplier counter should remain displayed"
            ).toBe(1);
          }
        );

        await test.step(
          "Apply the Availability reset while retaining Titanium",
          async () => {
            await productFiltersPage.applyFilters();

            const activeHeadingVisible =
              await productFiltersPage
                .activeFilterHeading
                .isVisible();

            expect.soft(
              activeHeadingVisible,
              "[TC_078] BUG_005: A Supplier active-filter indication should remain"
            ).toBe(true);

            if (activeHeadingVisible) {
              await expect.soft(
                productFiltersPage
                  .activeFilterHeading,
                "[TC_078] BUG_005: Supplier should remain active"
              ).toContainText(
                productFiltersData.groups.supplier
              );
            }

            const displayedSuppliers =
              await productListPage
                .getDisplayedProductSuppliers();

            expect.soft(
              displayedSuppliers.length,
              "[TC_078] At least one Titanium product should remain displayed"
            ).toBeGreaterThan(0);

            expect.soft(
              displayedSuppliers.every(
                (supplier) =>
                  supplier ===
                  productFiltersData.suppliers
                    .titanium
              ),
              `[TC_078] BUG_005: Every displayed supplier should remain Titanium. Actual suppliers: ${displayedSuppliers.join(
                ", "
              )}`
            ).toBe(true);
          }
        );
      }
    );
  }
);