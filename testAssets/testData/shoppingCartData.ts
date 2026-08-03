const shoppingCartData = {
  categories: {
    accessories: "Accessories",
    flatScreenTvs: "Flat Screen TVs",
  },

  products: {
    portableDvdPlayer: {
      name: '10" Portable DVD player',
      status: "Available",
      unitPrice: 449.99,
      displayedPrice: "449,99",
      currency: "EUR",
    },

    beamBreakerB2: {
      name: "Beam Breaker B-2",
      status: "Available",
      unitPrice: 679.0,
      displayedPrice: "679,00",
      currency: "EUR",
    },

    widescreenDvdPlayer: {
      name:
        '7" Widescreen Portable DVD Player w MP3',
      status: "Out of Stock",
      unitPrice: 249.99,
      displayedPrice: "249,99",
      currency: "EUR",
    },

      flatWatchHD41: {
          name: "Flat Watch HD41",
          status: "Available",
          unitPrice: 899.0,

          // Shopping Cart format
          displayedPrice: "899,00",

          // Product Details format
          detailsDisplayedPrice: "899,00",

          currency: "EUR",
          supplier: "Very Best Screens",
          description:
              "41-inch, 1366x768 Pixel, 16:9, HDTV ready",
          weight: "1.8 KG",
          measures: {
              width: "128",
              depth: "23",
              height: "79.1",
          },
      },
  },

  quantities: {
    one: {
      value: 1,
      displayedText: "1 x",
    },

    two: {
      value: 2,
      displayedText: "2 x",
    },

    three: {
      value: 3,
      displayedText: "3 x",
    },
  },

  headings: {
    shoppingCart: "Shopping Cart",
    editCart: "Edit Cart",
    checkout: "Checkout",
    checkoutItems: "Items",
  },

  sections: {
    activeItems:
      "Items in Shopping Cart",

    savedItems:
      "Items saved for later",
  },

  emptyStates: {
    activeCart:
      "Your cart is empty",

    savedItems:
      "No items saved for later",
  },

  controls: {
    editCart: "Edit your cart",
    saveChanges: "Save Changes",
    proceed: "Proceed",
    saveForLater: "Save for Later",
    restoreToCart:
      "Add to Shopping Cart",
    delete: "Delete",
    cancel: "Cancel",
  },

  deletionDialog: {
    heading: "Confirmation",

    message:
      "Do you want to remove this entry from your cart?",

    actions: {
      delete: "Delete",
      cancel: "Cancel",
    },
  },

  totals: {
    zero: {
      amount: 0,
      displayedText:
        "Total: 0,00 EUR",
    },

    onePortableDvdPlayer: {
      amount: 449.99,
      displayedText:
        "Total: 449,99 EUR",
    },

    portableDvdAndBeamBreaker: {
      amount: 1128.99,
      displayedText:
        "Total: 1.128,99 EUR",
    },

    threePortableDvdPlayers: {
      amount: 1349.97,
      displayedText:
        "Total: 1.349,97 EUR",
    },

    oneOutOfStockDvdPlayer: {
      amount: 249.99,
      displayedText:
        "Total: 249,99 EUR",
    },

    availableAndOutOfStock: {
      amount: 699.98,
      displayedText:
        "Total: 699,98 EUR",
    },

    threeDvdPlayersAndBeamBreaker: {
      amount: 2028.97,
      displayedText:
        "Total: 2.028,97 EUR",
    },

    twoPortableDvdPlayers: {
      amount: 899.98,
      displayedText:
        "Total: 899,98 EUR",
    },

    oneFlatWatchHD41: {
      amount: 899.0,
      displayedText:
        "Total: 899,00 EUR",
    },
      oneBeamBreaker: {
          amount: 679.0,
          displayedText: "Total: 679,00 EUR",
      },

      beamBreakerAndTwoPortableDvdPlayers: {
          amount: 1578.98,
          displayedText: "Total: 1.578,98 EUR",
      },
  },

  checkout: {
    returnToShop:
      "Return to Shop",
  },
} as const;

export default shoppingCartData;