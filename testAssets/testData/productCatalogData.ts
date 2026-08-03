export const productCatalogData = {
  expectedCategoryCount: 16,

  categories: [
    {
      testCaseId: "TC_016",
      name: "Accessories",
    },
    {
      testCaseId: "TC_017",
      name: "Computer System Accessories",
    },
    {
      testCaseId: "TC_018",
      name: "Desktop Computers",
    },
    {
      testCaseId: "TC_019",
      name: "Flat Screen TVs",
    },
    {
      testCaseId: "TC_020",
      name: "Flat Screens",
    },
    {
      testCaseId: "TC_021",
      name: "Graphics Card",
    },
    {
      testCaseId: "TC_022",
      name: "Keyboards",
    },
    {
      testCaseId: "TC_023",
      name: "Laptops",
    },
    {
      testCaseId: "TC_024",
      name: "Mice",
    },
    {
      testCaseId: "TC_025",
      name: "Printers",
    },
    {
      testCaseId: "TC_026",
      name: "Scanners",
    },
    {
      testCaseId: "TC_027",
      name: "Servers",
    },
    {
      testCaseId: "TC_028",
      name: "Smartphones and Tablets",
    },
    {
      testCaseId: "TC_029",
      name: "Software",
    },
    {
      testCaseId: "TC_030",
      name: "Speakers",
    },
    {
      testCaseId: "TC_031",
      name: "Telecommunication",
    },
  ],

  countValidation: {
    categoryName: "Flat Screen TVs",
    expectedCount: 3,
  },

  categorySwitch: {
    firstCategory: "Flat Screen TVs",
    secondCategory: "Laptops",
  },
} as const;