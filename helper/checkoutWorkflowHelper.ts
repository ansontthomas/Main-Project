import CheckoutPage from "../testAssets/pages/checkoutPage";

type CreditCardDetails = {
  cardholderName: string;
  cardNumber: string;
  securityCode: string;
  expirationDate: string;
};

type AddressDetails = {
  address: string;
  city: string;
  zipCode: string;
  country: string;
};

export default class CheckoutWorkflowHelper {
  checkoutPage: CheckoutPage;

  constructor(
    checkoutPage: CheckoutPage
  ) {
    this.checkoutPage =
      checkoutPage;
  }

  async completeCreditCardDetails(
    creditCardDetails:
      CreditCardDetails
  ): Promise<void> {
    await this.checkoutPage
      .continueFromItems();

    await this.checkoutPage
      .continueFromPaymentType();

    await this.checkoutPage
      .fillCreditCardDetails(
        creditCardDetails
          .cardholderName,
        creditCardDetails
          .cardNumber,
        creditCardDetails
          .securityCode,
        creditCardDetails
          .expirationDate
      );

    await this.checkoutPage
      .continueFromCreditCardDetails();
  }

  async completeInvoiceAddress(
    invoiceAddress:
      AddressDetails
  ): Promise<void> {
    await this.checkoutPage
      .fillInvoiceAddress(
        invoiceAddress.address,
        invoiceAddress.city,
        invoiceAddress.zipCode,
        invoiceAddress.country
      );
  }

  async continueWithInvoiceAddressAsShipping(
    invoiceAddress:
      AddressDetails
  ): Promise<void> {
    await this.completeInvoiceAddress(
      invoiceAddress
    );

    await this.checkoutPage
      .continueWithInvoiceAddressAsShippingAddress();
  }

  async continueWithSeparateShippingAddress(
    invoiceAddress:
      AddressDetails,
    shippingAddress:
      AddressDetails
  ): Promise<void> {
    await this.completeInvoiceAddress(
      invoiceAddress
    );

    await this.checkoutPage
      .selectDifferentShippingAddress();

    await this.checkoutPage
      .continueFromInvoiceAddress();

    await this.checkoutPage
      .fillShippingAddress(
        shippingAddress.address,
        shippingAddress.city,
        shippingAddress.zipCode,
        shippingAddress.country
      );

    await this.checkoutPage
      .continueFromShippingAddress();
  }

  async openOrderSummary():
    Promise<void> {
    await this.checkoutPage
      .openOrderSummary();
  }
}