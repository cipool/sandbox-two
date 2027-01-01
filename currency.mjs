/** Cents as dollars with two decimals, such as "12.05". Takes whole cents, zero or more. */
export function dollars(cents) {
  if (!Number.isSafeInteger(cents) || cents < 0) throw new RangeError("cents must be a whole number, zero or more")
  return `${Math.floor(cents / 100)}.${String(cents % 100).padStart(2, "0")}`
}
