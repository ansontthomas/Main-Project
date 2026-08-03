export const productDetailsData = {
  flatScreenTvs: {
    categoryName: "Flat Screen TVs",

    primaryProduct: {
      name: "Flat Watch HD32",
      supplier: "Very Best Screens",
      description:
        "32-inch, 1366x768 Pixel, 16:9, HDTV ready",
      weight: "2.6 KG",
      measures: "78 , 22.1 , 55",
      price: "1.459,00",
      currency: "EUR",
      status: "Available",
    },

    secondaryProduct: {
      name: "Flat Watch HD37",
      status: "Available",
    },
  },

  accessories: {
    categoryName: "Accessories",

    outOfStockProduct: {
      name:
        '7" Widescreen Portable DVD Player w MP3',
      status: "Out of Stock",
    },

    discontinuedProduct: {
      name: "Audio/Video Cable Kit - 4m",
      status: "Discontinued",
    },
  },

  actions: {
    addToCart: "Add to Cart",
    close: "Close",
  },
} as const;