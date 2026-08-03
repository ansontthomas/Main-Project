import { expect } from "@playwright/test";
import { convertDisplayedPriceToNumber } from "./priceUtility";

export function expectOnlyAllowedValues(
  actualValues: string[],
  allowedValues: string[],
  assertionMessage: string
): void {
  expect(
    actualValues.length,
    `${assertionMessage}. At least one product should be displayed`
  ).toBeGreaterThan(0);

  expect(
    actualValues.every((actualValue) =>
      allowedValues.includes(actualValue)
    ),
    `${assertionMessage}. Actual values: ${actualValues.join(", ")}`
  ).toBe(true);
}

export function expectPricesWithinRange(
  displayedPrices: string[],
  minimumPrice: number,
  maximumPrice: number,
  assertionMessage: string
): void {
  expect(
    displayedPrices.length,
    `${assertionMessage}. At least one product should be displayed`
  ).toBeGreaterThan(0);

  const numericPrices = displayedPrices.map(
    convertDisplayedPriceToNumber
  );

  expect(
    numericPrices.every(
      (price) =>
        price >= minimumPrice &&
        price <= maximumPrice
    ),
    `${assertionMessage}. Actual prices: ${displayedPrices.join(", ")}`
  ).toBe(true);
}