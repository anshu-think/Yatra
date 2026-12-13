/**
 * Medusa 2.23 stores prices in major currency units.
 * ₹100 is amount 100, not 10000 paise. Confirmed in Medusa pricing docs
 * and the starter's convertToLocale, which formats calculated_amount directly.
 * A live store API check is recorded in docs/DECISIONS.md after seed.
 */
export function formatInr(amountMajor: number): string {
  const whole = Number.isInteger(amountMajor);
  const grouped = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  }).format(amountMajor);
  return `₹${grouped}`;
}
