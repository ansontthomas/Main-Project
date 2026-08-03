const productComparisonData = {
  page: {
    heading: "Product Comparison",

    guidanceHeading:
      "How to Compare Products",

    guidance: {
      add:
        "Choose 'Compare' for each product you want to add to the comparison.",

      compare:
        "As soon as you have selected two products, you can compare the specifications.",

      remove:
        "Choose 'x' for a product to remove it from the selection.",
    },

    maximumComparisonCards: 2,
  },

  categories: {
    accessories: "Accessories",

    flatScreenTvs:
      "Flat Screen TVs",
  },

  products: {
    portableDvdPlayer: {
      name:
        '10" Portable DVD player',

      code: "HT-2001",

      price: "449,99",

      currency: "EUR",

      supplier: "Titanium",

      status: "Available",

      description:
        '10" LCD Screen, storage battery holds up to 8 hours',

      weight: "0.84 KG",

      measures:
        "24 , 19.5 , 29",

      imageFileName:
        "HT-2001.jpg",

      addedToCartMessage:
        'Product "10" Portable DVD player" added to your shopping cart',
    },

    widescreenDvdPlayer: {
      name:
        '7" Widescreen Portable DVD Player w MP3',

      code: "HT-2000",

      price: "249,99",

      currency: "EUR",

      supplier: "Titanium",

      status: "Out of Stock",

      description:
        '7" LCD Screen, storage battery holds up to 6 hours!',

      weight: "0.79 KG",

      measures:
        "21.4 , 19 , 27.6",

      imageFileName:
        "HT-2000.jpg",

      addedToCartMessage:
        'Product "7" Widescreen Portable DVD Player w MP3" added to your shopping cart',
    },

    cableKit: {
      name:
        "Audio/Video Cable Kit - 4m",

      code: "HT-2026",

      price: "29,99",

      currency: "EUR",

      supplier: "Titanium",

      status: "Discontinued",

      description:
        "Quality cables for notebooks and projectors",

      weight: "0.2 KG",

      measures:
        "21 , 10.2 , 13",

      imageFileName:
        "HT-2026.jpg",
    },

    flatWatch: {
      name:
        "Flat Watch HD32",

      code: "HT-6130",

      price: "1.459,00",

      currency: "EUR",

      supplier:
        "Very Best Screens",

      status: "Available",

      description:
        "32-inch, 1366x768 Pixel, 16:9, HDTV ready",

      weight: "2.6 KG",

      measures:
        "78 , 22.1 , 55",

      imageFileName:
        "HT-6130.jpg",
    },
    flatWatchHd37: {
  name: "Flat Watch HD37",

  code: "HT-6131",

  price: "1.199,00",

  currency: "EUR",

  supplier:
    "Very Best Screens",

  status: "Available",

  description:
    "37-inch, 1366x768 Pixel, 16:9, HDTV ready",

  imageFileName:
    "HT-6131.jpg",
},
  },

  dialogs: {
    outOfStockMessage:
      "This product is currently out of stock, but you can order it. It will be shipped as soon as it's available again",

    discontinuedMessage:
      "This product has been discontinued and cannot be ordered anymore",

    buttons: {
      ok: "OK",

      cancel: "Cancel",

      close: "Close",
    },
  },

  cart: {
    buttonName:
      "Show Shopping Cart",

    pageHeading:
      "Edit Cart",

    sectionHeading:
      "Items in Shopping Cart",

    emptyMessage:
      "Your cart is empty",
  },
};

export default productComparisonData;