import { Locator, Page } from "@playwright/test";

export default class ProductFiltersPage {
  page: Page;

  filterButton: Locator;
  filterDialog: Locator;
  mainFilterList: Locator;

  backButton: Locator;
  mainResetButton: Locator;
  detailResetButton: Locator;
  okButton: Locator;
  cancelButton: Locator;

  selectAllCheckbox: Locator;
  supplierSearchField: Locator;

  priceSlider: Locator;
  priceSliderInner: Locator;
  minimumPriceHandle: Locator;
  maximumPriceHandle: Locator;

  activeFilterHeading: Locator;

  constructor(page: Page) {
    this.page = page;

    this.filterButton = page.getByRole("button", {
      name: "Filter",
      exact: true,
    });
    this.filterDialog = page.locator(
      'div[id$="categoryFilterDialog-dialog"][role="dialog"]'
    );
    this.mainFilterList = this.filterDialog.locator(
      'ul[id$="categoryFilterDialog-filterlist-listUl"]'
    );

    this.backButton = this.filterDialog.getByRole("button", {
      name: "Navigate Back",
      exact: true,
    });

    this.mainResetButton = this.filterDialog.locator(
      'button[id$="categoryFilterDialog-resetbutton"]'
    );

    this.detailResetButton = this.filterDialog.locator(
      'button[id$="categoryFilterDialog-detailresetbutton"]'
    );

    this.okButton = this.filterDialog.getByRole("button", {
      name: "OK",
      exact: true,
    });

    this.cancelButton = this.filterDialog.getByRole("button", {
      name: "Cancel",
      exact: true,
    });

    this.selectAllCheckbox = this.filterDialog.getByRole("checkbox", {
      name: "Select All",
      exact: true,
    });

    this.supplierSearchField = this.filterDialog.locator(
      'input[type="search"][aria-label="Search"][placeholder="Search"]:visible'
    );

    this.priceSlider = this.filterDialog.locator(
      'div[id$="category--rangeSlider"]'
    );

    this.priceSliderInner = this.priceSlider.locator(
      'div[id$="category--rangeSlider-inner"]'
    );

    this.minimumPriceHandle = this.priceSlider.locator(
      '[data-ui5-handle-position="start"]'
    );

    this.maximumPriceHandle = this.priceSlider.locator(
      '[data-ui5-handle-position="end"]'
    );

    this.activeFilterHeading = page.locator(
      '[id$="categoryInfoToolbarTitle"]'
    );
  }

  filterGroupRow(groupName: string): Locator {
    return this.mainFilterList.getByRole("listitem").filter({
      has: this.page.getByText(groupName, {
        exact: true,
      }),
    });
  }

  filterGroupTitle(groupName: string): Locator {
    return this.filterGroupRow(groupName).getByText(groupName, {
      exact: true,
    });
  }

  filterGroupCounter(groupName: string): Locator {
    return this.filterGroupRow(groupName).locator(".sapMLIBCounter");
  }

  filterDetailHeading(groupName: string): Locator {
    return this.filterDialog
      .locator('h1[id$="categoryFilterDialog-detailtitle"]')
      .filter({
        hasText: `Filter By: ${groupName}`,
      });
  }
  visibleDetailList(): Locator {
    return this.filterDialog.locator('ul[role="list"]:visible').last();
  }

  filterOptionRow(optionName: string): Locator {
    return this.visibleDetailList()
      .getByRole("listitem")
      .filter({
        has: this.page.getByText(optionName, {
          exact: true,
        }),
      });
  }

  filterOptionText(optionName: string): Locator {
    return this.filterOptionRow(optionName).getByText(optionName, {
      exact: true,
    });
  }

  filterOptionCheckbox(optionName: string): Locator {
    return this.filterOptionRow(optionName).locator('[role="checkbox"]');
  }

  async openFilterPanel(): Promise<void> {
    await this.filterButton.waitFor({
      state: "visible",
    });

    await this.filterButton.click();

    try {
      await this.filterDialog.waitFor({
        state: "visible",
        timeout: 5000,
      });
    } catch {
      if (!(await this.filterDialog.isVisible())) {
        await this.filterButton.click();
      }

      await this.filterDialog.waitFor({
        state: "visible",
      });
    }
  }

  async openFilterGroup(groupName: string): Promise<void> {
    const groupTitle = this.filterGroupTitle(groupName);

    await groupTitle.waitFor({
      state: "visible",
    });

    await groupTitle.click();

    await this.filterDetailHeading(groupName).waitFor({
      state: "visible",
    });

    if (groupName === "Availability") {
      await this.selectAllCheckbox.waitFor({
        state: "visible",
      });
    }

    if (groupName === "Price") {
      await this.maximumPriceHandle.waitFor({
        state: "visible",
      });
    }

    if (groupName === "Supplier") {
      await this.supplierSearchField.waitFor({
        state: "visible",
      });
    }
  }

  async selectFilterOption(optionName: string): Promise<void> {
    const optionText = this.filterOptionText(optionName);

    await optionText.waitFor({
      state: "visible",
    });
    await optionText.click();
  }

  async toggleSelectAll(): Promise<void> {
    await this.selectAllCheckbox.waitFor({
      state: "visible",
    });

    await this.selectAllCheckbox.click();
  }

  async returnToMainFilterPanel(): Promise<void> {
    await this.backButton.waitFor({
      state: "visible",
    });

    await this.backButton.click();

    await this.mainFilterList.waitFor({
      state: "visible",
    });
  }

  async applyFilters(): Promise<void> {
    await this.okButton.click();

    await this.filterDialog.waitFor({
      state: "hidden",
    });
  }

  async cancelFilterChanges(): Promise<void> {
    await this.cancelButton.click();

    await this.filterDialog.waitFor({
      state: "hidden",
    });
  }

  async resetAllFilters(): Promise<void> {
    await this.mainResetButton.waitFor({
      state: "visible",
    });

    await this.mainResetButton.click();
  }

  async resetCurrentFilterGroup(): Promise<void> {
    await this.detailResetButton.waitFor({
      state: "visible",
    });

    await this.detailResetButton.click();
    await this.mainFilterList.waitFor({
      state: "visible",
    });
  }

  async enterSupplierSearch(searchTerm: string): Promise<void> {
    await this.supplierSearchField.waitFor({
      state: "visible",
    });

    await this.supplierSearchField.fill(searchTerm);
  }

  async clearSupplierSearch(): Promise<void> {
    await this.supplierSearchField.clear();
  }

  async getVisibleFilterOptionNames(): Promise<string[]> {
    const visibleRows = this.visibleDetailList().getByRole("listitem");
    const optionNames: string[] = [];
    const rowCount = await visibleRows.count();

    for (let index = 0; index < rowCount; index++) {
      const optionTitle = visibleRows
        .nth(index)
        .locator(".sapMSLITitleOnly");

      if ((await optionTitle.count()) === 0) {
        continue;
      }

      const optionName = (await optionTitle.innerText()).trim();

      if (optionName) {
        optionNames.push(optionName);
      }
    }

    return optionNames;
  }

  async setMaximumPrice(requiredMaximumPrice: number): Promise<void> {
    await this.maximumPriceHandle.waitFor({
      state: "visible",
    });

    await this.maximumPriceHandle.scrollIntoViewIfNeeded();

    const minimumValue = Number(
      await this.maximumPriceHandle.getAttribute("aria-valuemin")
    );

    const maximumValue = Number(
      await this.maximumPriceHandle.getAttribute("aria-valuemax")
    );

    if (Number.isNaN(minimumValue) || Number.isNaN(maximumValue)) {
      throw new Error("The Price slider range could not be read");
    }

    if (
      requiredMaximumPrice < minimumValue ||
      requiredMaximumPrice > maximumValue
    ) {
      throw new Error(
        `Required maximum price ${requiredMaximumPrice} is outside the slider range ${minimumValue}-${maximumValue}`
      );
    }

    const sliderBox = await this.priceSliderInner.boundingBox();
    const handleBox = await this.maximumPriceHandle.boundingBox();

    if (!sliderBox || !handleBox) {
      throw new Error("The maximum-price slider handle is not visible");
    }

    const targetRatio =
      (requiredMaximumPrice - minimumValue) / (maximumValue - minimumValue);

    const targetX = sliderBox.x + sliderBox.width * targetRatio;
    const targetY = handleBox.y + handleBox.height / 2;

    await this.page.mouse.move(
      handleBox.x + handleBox.width / 2,
      handleBox.y + handleBox.height / 2
    );

    await this.page.mouse.down();

    await this.page.mouse.move(targetX, targetY, {
      steps: 20,
    });

    await this.page.mouse.up();
    await this.maximumPriceHandle.focus();
    for (let attempt = 0; attempt < 100; attempt++) {
      const currentValue = Number(
        await this.maximumPriceHandle.getAttribute("aria-valuenow")
      );

      if (currentValue === requiredMaximumPrice) {
        return;
      }

      if (currentValue > requiredMaximumPrice) {
        await this.maximumPriceHandle.press("ArrowLeft");
      } else {
        await this.maximumPriceHandle.press("ArrowRight");
      }
    }

    const finalValue =
      await this.maximumPriceHandle.getAttribute("aria-valuenow");

    throw new Error(
      `The maximum-price handle reached ${finalValue} instead of ${requiredMaximumPrice}`
    );
  }

  async hoverMaximumPriceHandle(): Promise<void> {
    await this.maximumPriceHandle.waitFor({
      state: "visible",
    });

    await this.maximumPriceHandle.hover();
  }
}