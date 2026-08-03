export const addToCartData = {
  categories: {
    accessories: "Accessories",
    flatScreenTvs: "Flat Screen TVs",
  },

  products: {
    portableDvdPlayer: {
      name: '10" Portable DVD player',
      status: "Available",
    },

    flatWatch: {
      name: "Flat Watch HD32",
      status: "Available",
    },

    widescreenDvdPlayer: {
      name:
        '7" Widescreen Portable DVD Player w MP3',
      status: "Out of Stock",
    },

    cableKit: {
      name:
        "Audio/Video Cable Kit - 4m",
      status: "Discontinued",
    },

    recentlyViewed: {
      name: "Smartphone Alpha",
      status: "Available",
    },

    favorite: {
      name: "ITelO FlexTop I4000",
      status: "Available",
    },
  },

  homeSections: {
    recentlyViewed:
      "Recently Viewed Items",

    promoted:
      "Promoted Items",

    favorites:
      "Favorites",
  },

cart: {
  shoppingCartHeading:
    "Shopping Cart",

  editCartHeading:
    "Edit Cart",

  sectionHeading:
    "Items in Shopping Cart",

  emptyMessage:
    "Your cart is empty",

  quantities: {
    one: "1 x",
    two: "2 x",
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

  confirmationMessage: {
    prefix: 'Product "',

    suffix:
      '" added to your shopping cart',
  },
};

export default addToCartData;