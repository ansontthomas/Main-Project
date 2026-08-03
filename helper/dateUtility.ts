export function generateFutureExpirationDate(
  yearsAhead: number = 1
): string {
  if (
    !Number.isInteger(yearsAhead) ||
    yearsAhead < 1
  ) {
    throw new Error(
      `Years ahead must be a positive integer. Received: ${yearsAhead}`
    );
  }

  const currentDate = new Date();

  const futureYear =
    currentDate.getFullYear() +
    yearsAhead;

  const futureMonth = String(
    currentDate.getMonth() + 1
  ).padStart(2, "0");

  return `${futureMonth}/${futureYear}`;
}