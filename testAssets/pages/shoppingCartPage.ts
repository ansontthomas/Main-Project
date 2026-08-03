import { Locator, Page } from "@playwright/test";

export default class ShoppingCartPage {
  page: Page;

  shoppingCartButton: Locator;
  cartPageHeading: Locator;

  cartEntryList: Locator;
  cartSectionHeading: Locator;
  emptyCartMessage: Locator;

  saveForLaterList: Locator;
  savedItemsSectionHeading: Locator;
  noSavedItemsMessage: Locator;

  cartTotal: Locator;
  proceedButton: Locator;
  editCartButton: Locator;
  saveChangesButton: Locator;

  visibleAlertDialog: Locator;

  constructor(page: Page) {
    this.page = page;

    this.shoppingCartButton = page
      .getByRole("button", {
        name: "Show Shopping Cart",
        exact: true,
      })
      .last();

    this.cartPageHeading = page.locator(
      '[id="container-cart---cartView--page-title-inner"]'
    );

    this.cartEntryList = page.locator(
      '[id="container-cart---cartView--entryList"]'
    );

    this.cartSectionHeading = this.cartEntryList.getByText(
      "Items in Shopping Cart",
      {
        exact: true,
      }
    );

    this.emptyCartMessage = this.cartEntryList.getByText(
      "Your cart is empty",
      {
        exact: true,
      }
    );

    this.saveForLaterList = page.locator(
      '[id="container-cart---cartView--saveForLaterList"]'
    );

    this.savedItemsSectionHeading = this.saveForLaterList.getByText(
      "Items saved for later",
      {
        exact: true,
      }
    );

    this.noSavedItemsMessage = this.saveForLaterList.getByText(
      "No items saved for later",
      {
        exact: true,
      }
    );

    this.cartTotal = page.locator(
      '[id="container-cart---cartView--totalPriceText"]'
    );

    this.proceedButton = page.locator(
      '[id="container-cart---cartView--proceedButton"]'
    );

    this.editCartButton = page.locator(
      '[id="container-cart---cartView--editButton"]'
    );

    this.saveChangesButton = page.locator(
      '[id="container-cart---cartView--doneButton"]'
    );

    this.visibleAlertDialog = page.locator('[role="alertdialog"]:visible');
  }

  addedToCartMessage(expectedMessage: string): Locator {
    return this.page
      .locator(".sapMMessageToast[role='alert']")
      .filter({
        hasText: expectedMessage,
      })
      .last();
  }

  dialogHeading(expectedHeading: string): Locator {
    return this.visibleAlertDialog.getByRole("heading", {
      name: expectedHeading,
      exact: true,
    });
  }

  dialogMessage(expectedMessage: string): Locator {
    return this.visibleAlertDialog.getByText(expectedMessage, {
      exact: true,
    });
  }

  dialogButton(buttonName: string): Locator {
    return this.visibleAlertDialog.getByRole("button", {
      name: buttonName,
      exact: true,
    });
  }

  cartProductRow(productName: string): Locator {
    return this.cartEntryList
      .locator("li[role='listitem']")
      .filter({
        has: this.page.locator(".sapMObjLTitle").filter({
          hasText: productName,
        }),
      });
  }

  cartProductName(productName: string): Locator {
    return this.cartProductRow(productName)
      .locator(".sapMObjLTitle")
      .filter({
        hasText: productName,
      })
      .first();
  }

  cartProductQuantity(productName: string, quantity: string): Locator {
    return this.cartProductRow(productName)
      .locator(".sapMObjLIntro")
      .getByText(quantity, {
        exact: true,
      });
  }

  cartProductPrice(productName: string): Locator {
    return this.cartProductRow(productName)
      .locator(".sapMObjectNumberText")
      .first();
  }

  cartProductCurrency(productName: string): Locator {
    return this.cartProductRow(productName)
      .locator(".sapMObjectNumberUnit")
      .first();
  }

  cartProductStatus(productName: string, productStatus: string): Locator {
    return this.cartProductRow(productName)
      .locator(".sapMObjStatusText")
      .filter({
        hasText: productStatus,
      })
      .first();
  }

  saveForLaterControl(productName: string): Locator {
    return this.cartProductRow(productName).getByRole("link", {
      name: "Save for Later",
      exact: true,
    });
  }

  activeProductDeleteButton(productName: string): Locator {
    return this.cartProductRow(productName).getByRole("button", {
      name: "Delete",
      exact: true,
    });
  }

  savedProductRow(productName: string): Locator {
    return this.saveForLaterList
      .locator("li[role='listitem']")
      .filter({
        has: this.page.locator(".sapMObjLTitle").filter({
          hasText: productName,
        }),
      });
  }

  savedProductName(productName: string): Locator {
    return this.savedProductRow(productName)
      .locator(".sapMObjLTitle")
      .filter({
        hasText: productName,
      })
      .first();
  }

  savedProductQuantity(productName: string, quantity: string): Locator {
    return this.savedProductRow(productName)
      .locator(".sapMObjLIntro")
      .getByText(quantity, {
        exact: true,
      });
  }

  savedProductPrice(productName: string): Locator {
    return this.savedProductRow(productName)
      .locator(".sapMObjectNumberText")
      .first();
  }

  savedProductCurrency(productName: string): Locator {
    return this.savedProductRow(productName)
      .locator(".sapMObjectNumberUnit")
      .first();
  }

  savedProductStatus(productName: string, productStatus: string): Locator {
    return this.savedProductRow(productName)
      .locator(".sapMObjStatusText")
      .filter({
        hasText: productStatus,
      })
      .first();
  }

  restoreToCartControl(productName: string): Locator {
    return this.savedProductRow(productName).getByRole("link", {
      name: "Add to Shopping Cart",
      exact: true,
    });
  }

  savedProductDeleteButton(productName: string): Locator {
    return this.savedProductRow(productName).getByRole("button", {
      name: "Delete",
      exact: true,
    });
  }

  async openShoppingCart(): Promise<void> {
    await this.shoppingCartButton.click();

    await this.cartEntryList.waitFor({
      state: "visible",
    });

    await this.cartPageHeading.waitFor({
      state: "visible",
    });
  }

  async selectProceed(): Promise<void> {
    await this.proceedButton.click();
  }

  async openEditCart(): Promise<void> {
    await this.editCartButton.click();

    await this.saveChangesButton.waitFor({
      state: "visible",
    });
  }

  async saveCartChanges(): Promise<void> {
    await this.saveChangesButton.click();

    await this.saveChangesButton.waitFor({
      state: "hidden",
    });

    await this.cartPageHeading.waitFor({
      state: "visible",
    });
  }

  async moveProductToSavedItems(productName: string): Promise<void> {
    await this.saveForLaterControl(productName).click();

    await this.savedProductRow(productName).waitFor({
      state: "visible",
    });

    await this.cartProductRow(productName).waitFor({
      state: "hidden",
    });
  }

  async restoreSavedProductToCart(productName: string): Promise<void> {
    await this.restoreToCartControl(productName).click();

    await this.cartProductRow(productName).waitFor({
      state: "visible",
    });

    await this.savedProductRow(productName).waitFor({
      state: "hidden",
    });
  }

  async selectActiveProductDelete(productName: string): Promise<void> {
    await this.activeProductDeleteButton(productName).click();

    await this.visibleAlertDialog.waitFor({
      state: "visible",
    });
  }

  async selectSavedProductDelete(productName: string): Promise<void> {
    await this.savedProductDeleteButton(productName).click();

    await this.visibleAlertDialog.waitFor({
      state: "visible",
    });
  }

  async selectDialogAction(buttonName: string): Promise<void> {
    await this.dialogButton(buttonName).click();
  }

  async openProductDetailsFromCart(productName: string): Promise<void> {
    await this.cartProductRow(productName).click();
  }

  async waitForAddedToCartMessageToClose(
    expectedMessage: string
  ): Promise<void> {
    await this.addedToCartMessage(expectedMessage).waitFor({
      state: "hidden",
    });
  }

  async getCartProductEntryCount(productName: string): Promise<number> {
    return await this.cartProductRow(productName).count();
  }

  async getSavedProductEntryCount(productName: string): Promise<number> {
    return await this.savedProductRow(productName).count();
  }

  async getDisplayedCartProductNames(): Promise<string[]> {
    const displayedProductNames: string[] = [];
    const cartProductRows = this.cartEntryList.locator("li[role='listitem']");
    const productCount = await cartProductRows.count();

    for (let index = 0; index < productCount; index++) {
      const productTitle = cartProductRows
        .nth(index)
        .locator(".sapMObjLTitle");

      if ((await productTitle.count()) === 0) {
        continue;
      }

      const productName = (await productTitle.first().innerText()).trim();

      if (productName) {
        displayedProductNames.push(productName);
      }
    }

    return displayedProductNames;
  }

  async getDisplayedSavedProductNames(): Promise<string[]> {
    const displayedProductNames: string[] = [];
    const savedProductRows = this.saveForLaterList.locator(
      "li[role='listitem']"
    );
    const productCount = await savedProductRows.count();

    for (let index = 0; index < productCount; index++) {
      const productTitle = savedProductRows
        .nth(index)
        .locator(".sapMObjLTitle");

      if ((await productTitle.count()) === 0) {
        continue;
      }

      const productName = (await productTitle.first().innerText()).trim();

      if (productName) {
        displayedProductNames.push(productName);
      }
    }

    return displayedProductNames;
  }
}