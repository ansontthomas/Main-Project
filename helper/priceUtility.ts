export function convertDisplayedPriceToNumber(
    displayedPrice: string
): number {
    const normalizedPrice =
        displayedPrice
            .trim()
            .replace(/\./g, "")
            .replace(",", ".")
            .replace(/[^\d.-]/g, "");

const numericPrice =
  Number(normalizedPrice);

if (
  normalizedPrice.length === 0 ||
  !Number.isFinite(numericPrice)
) {
  throw new Error(
    `Unable to convert the displayed price "${displayedPrice}" into a number`
  );
}

    return numericPrice;
}