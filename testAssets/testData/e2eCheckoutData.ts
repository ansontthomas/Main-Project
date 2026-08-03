const e2eCheckoutData = {
  paymentType: "Credit Card",

  creditCard: {
    cardholderName: "Anson Thomas",
    cardNumber:"1234-5678-9876-5435",
    securityCode: "555",
    expirationYearsAhead: 1,
  },

  invoiceAddress: {
    address: "Green Villa 12",
    city: "Kochi",
    zipCode: "682001",
    country: "India",
  },

  shippingAddress: {
    address: "Blue Villa 45",
    city: "Bengaluru",
    zipCode: "560001",
    country: "India",
  },

  deliveryType: "Standard",
  sameAsInvoiceAddressText:
  "Same as invoice address",

  orderSubmission: {
    confirmationMessage:
      "Are you sure you want to submit your order?",
  },

  orderCompletion: {
    completedText:
      "Order Completed",

    thankYouMessage:
      "Thank you for your order!",

    orderNumberLabel:
      "Your order number:",

    confirmationEmail:
      "newsletter@openui5isgreat.corp",
  },
} as const;

export default e2eCheckoutData;