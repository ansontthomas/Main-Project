export const productFiltersData = {
  categories: {
    accessories: "Accessories",
    flatScreenTvs: "Flat Screen TVs",
  },

  groups: {
    availability: "Availability",
    price: "Price",
    supplier: "Supplier",
  },

  availability: {
    available: "Available",
    outOfStock: "Out of Stock",
    discontinued: "Discontinued",

    allValues: [
      "Available",
      "Out of Stock",
      "Discontinued",
    ],
  },

  suppliers: {
    titanium: "Titanium",
    technocom: "Technocom",

    allValues: [
      "Alpha Printers",
      "Brainsoft",
      "Fasttech",
      "Oxynum",
      "Printer for All",
      "Red Point Stores",
      "Smartcards",
      "Speaker Experts",
      "Technocom",
      "Titanium",
      "Ultrasonic United",
      "Very Best Screens",
    ],
  },

  price: {
    minimum: 0,
    defaultMaximum: 5000,
    selectedMaximum: 2050,
    currency: "EUR",
    appliedRange: "0 - 2050 EUR",
  },

  activeFilterHeadings: {
    priceOnly:
      "Filtered by Price (0 - 2050 EUR)",

    availabilityAndSupplier:
      "Filtered by Availability, Supplier",

    allFilters:
      "Filtered by Availability, Supplier, Price (0 - 2050 EUR)",
  },

  boundaryProduct: {
    name: "Flyer",
    price: "0,00",
    currency: "EUR",
  },

  messages: {
    noProductsFound: "No products found",
  },
};