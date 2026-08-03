import {
  expect,
  Locator,
  Page,
} from "@playwright/test";

import ElementActionHelper from "../../helper/elementActionHelper";

export default class CheckoutPage {
  page: Page;
  elementActionHelper: ElementActionHelper;

  checkoutView: Locator;
  checkoutHeading: Locator;
  checkoutWizard: Locator;

  itemsStep: Locator;
  checkoutEntryList: Locator;
  checkoutTotal: Locator;
  itemsContinueButton: Locator;

  paymentTypeStep: Locator;
  defaultCreditCardOption: Locator;
  paymentTypeContinueButton: Locator;

  creditCardDetailsStep: Locator;
  cardholderNameInput: Locator;
  cardNumberInput: Locator;
  securityCodeInput: Locator;
  expirationDateInput: Locator;
  creditCardContinueButton: Locator;

  invoiceAddressStep: Locator;
  invoiceAddressInput: Locator;
  invoiceCityInput: Locator;
  invoiceZipCodeInput: Locator;
  invoiceCountryInput: Locator;
  differentShippingAddressCheckbox: Locator;
  invoiceAddressContinueButton: Locator;

  shippingAddressStep: Locator;
  shippingAddressForm: Locator;
  shippingAddressInput: Locator;
  shippingCityInput: Locator;
  shippingZipCodeInput: Locator;
  shippingCountryInput: Locator;
  shippingAddressContinueButton: Locator;

  deliveryTypeStep: Locator;
  defaultStandardDeliveryOption: Locator;
  orderSummaryButton: Locator;

  checkoutSummary: Locator;
  summaryItemsSection: Locator;
  summaryPaymentTypeSection: Locator;
  summaryCreditCardSection: Locator;
  summaryInvoiceAddressSection: Locator;
  summaryDeliveryTypeSection: Locator;
  summaryShippingAddressSection: Locator;
  summaryTotal: Locator;

  submitButton: Locator;
  cancelButton: Locator;

  orderConfirmationMessage: Locator;
  confirmOrderButton: Locator;
  returnToShopButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.elementActionHelper =
      new ElementActionHelper();

    this.checkoutView = page.locator(
      '[id="container-cart---checkoutView"]'
    );

    this.checkoutHeading = page.locator(
      '[id="container-cart---checkoutView--wizardContentPage-title-inner"]'
    );

    this.checkoutWizard =
      page.getByLabel("Checkout Wizard");

    /*
     * Checkout Items stage
     */
    this.itemsStep = page.locator(
      '[id="container-cart---checkoutView--contentsStep"]'
    );

    this.checkoutEntryList = page.locator(
      '[id="container-cart---checkoutView--entryList"]'
    );

    /*
     * The Checkout total has a generated
     * SAPUI5 child ID. It is located inside
     * the stable Items step.
     */
    this.checkoutTotal =
      this.itemsStep.getByText(/^Total:/).first();

    this.itemsContinueButton = page
      .getByRole("region", {
        name: /Step1 Items/,
      })
      .getByRole("button", {
        name: "Step",
      });

    /*
     * Payment Type stage
     */
    this.paymentTypeStep = page.getByRole(
      "region",
      {
        name: /Step2 Payment Type/,
      }
    );

    this.defaultCreditCardOption =
      this.checkoutWizard.getByText(
        "Credit Card",
        {
          exact: true,
        }
      );

    this.paymentTypeContinueButton =
      this.paymentTypeStep.getByRole(
        "button",
        {
          name: "Step",
        }
      );

    /*
     * Credit Card Details stage
     */
    this.creditCardDetailsStep =
      page.getByRole("region", {
        name: /Step3 Credit Card Details/,
      });

    this.cardholderNameInput =
      this.creditCardDetailsStep.getByRole(
        "textbox",
        {
          name: "Cardholder's Name",
          exact: true,
        }
      );

    this.cardNumberInput =
      this.creditCardDetailsStep.getByRole(
        "textbox",
        {
          name: "Card Number",
          exact: true,
        }
      );

    this.securityCodeInput =
      this.creditCardDetailsStep.getByRole(
        "textbox",
        {
          name: "Security Code",
          exact: true,
        }
      );

    this.expirationDateInput =
      this.creditCardDetailsStep.getByRole(
        "textbox",
        {
          name: "Expiration Date (MM/YYYY)",
          exact: true,
        }
      );

    this.creditCardContinueButton =
      this.creditCardDetailsStep.getByRole(
        "button",
        {
          name: "Step",
        }
      );

    /*
     * Invoice Address stage
     */
    this.invoiceAddressStep =
      page.getByRole("region", {
        name: /Step4 Invoice Address/,
      });

    this.invoiceAddressInput =
      this.invoiceAddressStep.getByRole(
        "textbox",
        {
          name: "Address",
          exact: true,
        }
      );

    this.invoiceCityInput =
      this.invoiceAddressStep.getByRole(
        "textbox",
        {
          name: "City",
          exact: true,
        }
      );

    this.invoiceZipCodeInput =
      this.invoiceAddressStep.getByRole(
        "textbox",
        {
          name: "Zip Code",
          exact: true,
        }
      );

    this.invoiceCountryInput =
      this.invoiceAddressStep.getByRole(
        "textbox",
        {
          name: "Country",
          exact: true,
        }
      );

    this.differentShippingAddressCheckbox =
      this.invoiceAddressStep.getByRole(
        "checkbox",
        {
          name: /Use Different Address for/,
        }
      );

    this.invoiceAddressContinueButton =
      this.invoiceAddressStep.getByRole(
        "button",
        {
          name: "Step",
        }
      );

    /*
     * Shipping Address stage
     */
    this.shippingAddressStep =
      page.getByRole("region", {
        name: /Step5 Shipping Address/,
      });

    this.shippingAddressForm =
      this.shippingAddressStep.getByRole(
        "form",
        {
          name: "Shipping Address",
          exact: true,
        }
      );

    this.shippingAddressInput =
      this.shippingAddressForm.getByPlaceholder(
        "Enter your street name and"
      );

    this.shippingCityInput =
      this.shippingAddressForm.getByPlaceholder(
        "Enter your city"
      );

    this.shippingZipCodeInput =
      this.shippingAddressForm.getByPlaceholder(
        "Enter your zip code"
      );

    this.shippingCountryInput =
      this.shippingAddressForm.getByPlaceholder(
        "Enter your country"
      );

    this.shippingAddressContinueButton =
      this.shippingAddressStep.getByRole(
        "button",
        {
          name: "Step",
        }
      );

    /*
     * Delivery Type stage
     *
     * The step number can change depending
     * on whether a separate Shipping Address
     * is used. Therefore, only the stage name
     * is matched.
     */
    this.deliveryTypeStep =
      page.getByRole("region", {
        name: /Step\d+ Delivery Type/,
      });

    this.defaultStandardDeliveryOption =
      this.deliveryTypeStep.getByText(
        "Standard",
        {
          exact: true,
        }
      );

    this.orderSummaryButton =
      this.deliveryTypeStep.getByRole(
        "button",
        {
          name: "Order Summary",
          exact: true,
        }
      );

    /*
     * Checkout Order Summary
     */
    this.checkoutSummary =
      page.getByLabel("Checkout Summary");

    this.summaryItemsSection =
      this.checkoutSummary.getByRole(
        "form",
        {
          name: "Items",
          exact: true,
        }
      );

    this.summaryPaymentTypeSection =
      this.checkoutSummary.getByRole(
        "form",
        {
          name: "Payment Type",
          exact: true,
        }
      );

    this.summaryCreditCardSection =
      this.checkoutSummary.getByRole(
        "form",
        {
          name: "Credit Card Payment",
          exact: true,
        }
      );

    this.summaryInvoiceAddressSection =
      this.checkoutSummary.getByRole(
        "form",
        {
          name: "Invoice Address",
          exact: true,
        }
      );

    this.summaryDeliveryTypeSection =
      this.checkoutSummary.getByRole(
        "form",
        {
          name: "Delivery Type",
          exact: true,
        }
      );

    this.summaryShippingAddressSection =
      this.checkoutSummary.getByRole(
        "form",
        {
          name: "Shipping Address",
          exact: true,
        }
      );

    this.summaryTotal = page.locator(
      '[id="container-cart---checkoutView--toolbarTotalPrice"]'
    );

    this.submitButton =
      page.getByRole("button", {
        name: "Submit",
        exact: true,
      });

    this.cancelButton =
      page.getByRole("button", {
        name: "Cancel",
        exact: true,
      });

    /*
     * Order submission confirmation
     */
    this.orderConfirmationMessage =
      page.getByText(
        "Are you sure you want to submit your order?",
        {
          exact: true,
        }
      );

    this.confirmOrderButton =
      page.getByRole("button", {
        name: "Yes",
        exact: true,
      });

    this.returnToShopButton =
      page.getByRole("button", {
        name: "Return to Shop",
        exact: true,
      });
  }

  checkoutProductRow(
    productName: string
  ): Locator {
    return this.checkoutEntryList
      .locator("li[role='listitem']")
      .filter({
        has: this.page
          .locator(".sapMObjLTitle")
          .filter({
            hasText: productName,
          }),
      });
  }

  checkoutProductName(
    productName: string
  ): Locator {
    return this.checkoutProductRow(
      productName
    )
      .locator(".sapMObjLTitle")
      .filter({
        hasText: productName,
      })
      .first();
  }

  checkoutProductQuantity(
    productName: string,
    quantity: string
  ): Locator {
    return this.checkoutProductRow(
      productName
    )
      .locator(".sapMObjLIntro")
      .getByText(quantity, {
        exact: true,
      });
  }

  checkoutProductPrice(
    productName: string
  ): Locator {
    return this.checkoutProductRow(
      productName
    )
      .locator(".sapMObjectNumberText")
      .first();
  }

  checkoutProductCurrency(
    productName: string
  ): Locator {
    return this.checkoutProductRow(
      productName
    )
      .locator(".sapMObjectNumberUnit")
      .first();
  }

  checkoutProductStatus(
    productName: string,
    productStatus: string
  ): Locator {
    return this.checkoutProductRow(
      productName
    )
      .locator(".sapMObjStatusText")
      .filter({
        hasText: productStatus,
      })
      .first();
  }

  summaryProductRow(
    productName: string
  ): Locator {
    return this.summaryItemsSection
      .getByRole("listitem")
      .filter({
        hasText: productName,
      })
      .first();
  }

  async waitForCheckoutView():
    Promise<void> {
    await this.checkoutView.waitFor({
      state: "visible",
    });

    await this.checkoutHeading.waitFor({
      state: "visible",
    });

    await this.checkoutEntryList.waitFor({
      state: "visible",
    });
  }

  async continueFromItems():
    Promise<void> {
    await this.elementActionHelper.click(
      this.itemsContinueButton
    );

    await this.paymentTypeStep.waitFor({
      state: "visible",
    });
  }

  async continueFromPaymentType():
    Promise<void> {
    await this.elementActionHelper.click(
      this.paymentTypeContinueButton
    );

    await this.creditCardDetailsStep.waitFor({
      state: "visible",
    });
  }

  async fillCreditCardDetails(
    cardholderName: string,
    cardNumber: string,
    securityCode: string,
    expirationDate: string
  ): Promise<void> {
    await this.elementActionHelper.fill(
      this.cardholderNameInput,
      cardholderName
    );

    await expect(
      this.cardholderNameInput
    ).toHaveValue(
      cardholderName
    );

    await this.elementActionHelper.fill(
      this.cardNumberInput,
      cardNumber
    );

    await expect(
      this.cardNumberInput
    ).toHaveValue(
      cardNumber
    );

    await this.elementActionHelper.fill(
      this.securityCodeInput,
      securityCode
    );

    await expect(
      this.securityCodeInput
    ).toHaveValue(
      securityCode
    );

    await this.elementActionHelper.fill(
      this.expirationDateInput,
      expirationDate
    );

    await expect(
      this.expirationDateInput
    ).toHaveValue(
      expirationDate
    );

    await this.elementActionHelper.pressEnter(
      this.expirationDateInput
    );
  }

  async continueFromCreditCardDetails():
    Promise<void> {
    await this.elementActionHelper.click(
      this.creditCardContinueButton
    );

    await this.invoiceAddressStep.waitFor({
      state: "visible",
    });
  }

  async fillInvoiceAddress(
    address: string,
    city: string,
    zipCode: string,
    country: string
  ): Promise<void> {
    await this.elementActionHelper.fill(
      this.invoiceAddressInput,
      address
    );

    await expect(
      this.invoiceAddressInput
    ).toHaveValue(
      address
    );

    await this.elementActionHelper.fill(
      this.invoiceCityInput,
      city
    );

    await expect(
      this.invoiceCityInput
    ).toHaveValue(
      city
    );

    await this.elementActionHelper.fill(
      this.invoiceZipCodeInput,
      zipCode
    );

    await expect(
      this.invoiceZipCodeInput
    ).toHaveValue(
      zipCode
    );

    await this.elementActionHelper.fill(
      this.invoiceCountryInput,
      country
    );

    await expect(
      this.invoiceCountryInput
    ).toHaveValue(
      country
    );

    await this.elementActionHelper.pressEnter(
      this.invoiceCountryInput
    );
  }

  async selectDifferentShippingAddress():
    Promise<void> {
    await this.elementActionHelper.selectCheckbox(
      this.differentShippingAddressCheckbox
    );
  }

  async continueFromInvoiceAddress():
    Promise<void> {
    await this.elementActionHelper.click(
      this.invoiceAddressContinueButton
    );

    await this.shippingAddressStep.waitFor({
      state: "visible",
    });
  }

  async continueWithInvoiceAddressAsShippingAddress():
    Promise<void> {
    await this.elementActionHelper.click(
      this.invoiceAddressContinueButton
    );

    await this.deliveryTypeStep.waitFor({
      state: "visible",
    });
  }

  async fillShippingAddress(
    address: string,
    city: string,
    zipCode: string,
    country: string
  ): Promise<void> {
    await this.elementActionHelper.fill(
      this.shippingAddressInput,
      address
    );

    await expect(
      this.shippingAddressInput
    ).toHaveValue(
      address
    );

    await this.elementActionHelper.fill(
      this.shippingCityInput,
      city
    );

    await expect(
      this.shippingCityInput
    ).toHaveValue(
      city
    );

    await this.elementActionHelper.fill(
      this.shippingZipCodeInput,
      zipCode
    );

    await expect(
      this.shippingZipCodeInput
    ).toHaveValue(
      zipCode
    );

    await this.elementActionHelper.fill(
      this.shippingCountryInput,
      country
    );

    await expect(
      this.shippingCountryInput
    ).toHaveValue(
      country
    );

    await this.elementActionHelper.pressEnter(
      this.shippingCountryInput
    );
  }

  async continueFromShippingAddress():
    Promise<void> {
    await this.elementActionHelper.click(
      this.shippingAddressContinueButton
    );

    await this.deliveryTypeStep.waitFor({
      state: "visible",
    });
  }

  async openOrderSummary():
    Promise<void> {
    await this.elementActionHelper.click(
      this.orderSummaryButton
    );

    await this.checkoutSummary.waitFor({
      state: "visible",
    });

    await this.submitButton.waitFor({
      state: "visible",
    });
  }

  async submitOrder():
    Promise<void> {
    await this.elementActionHelper.click(
      this.submitButton
    );

    await this.orderConfirmationMessage.waitFor({
      state: "visible",
    });
  }

  async confirmOrderSubmission():
    Promise<void> {
    await this.elementActionHelper.click(
      this.confirmOrderButton
    );
  }

  async returnToShop():
    Promise<void> {
    await this.elementActionHelper.click(
      this.returnToShopButton
    );

    await this.checkoutView.waitFor({
      state: "hidden",
    });
  }
}