import { test, expect } from "../pages/shoppingCartFixture";
import { homePageData } from "../testData/homePageData";

test.describe("REQ-002 | Demo Login @functional @functional @login", () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.launchApplication();
  });

  test(
    "TC_012 - Verify the demo login control is available on the shopping application",
    async ({ homePage }) => {
      await test.step(
        "Verify the SAPUI5 Shopping Cart application is displayed",
        async () => {
          await expect(
            homePage.welcomeHeading,
            "[TC_012] The SAPUI5 Shopping Cart application should be displayed"
          ).toBeVisible();
        }
      );

      await test.step(
        "Verify the demo login control is available in the upper-right area",
        async () => {
          await expect(
            homePage.demoLoginButton,
            "[TC_012] The demo login control should be visible on the home page"
          ).toBeVisible();

          await expect(
            homePage.demoLoginButton,
            "[TC_012] The demo login control should be enabled"
          ).toBeEnabled();
        }
      );
    }
  );

  test(
    "TC_013 - Verify selecting the demo login control displays visible success feedback",
    async ({ homePage }) => {
      await test.step(
        "Select the demo login control",
        async () => {
          await homePage.selectDemoLogin();
        }
      );

      await test.step(
        "Verify the successful login feedback is displayed",
        async () => {
          await expect(
            homePage.loginSuccessMessage(
              homePageData.demoLogin.successMessage
            ),
            `[TC_013] The system should display the success message: ${homePageData.demoLogin.successMessage}`
          ).toBeVisible();
        }
      );
    }
  );
});