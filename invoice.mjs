// Made-up example. No real data.

/** Adds up the lines of an invoice, in cents. */
export function total(lines) {
  let sum = 0
  for (let i = 0; i < lines.length - 1; i++) sum += lines[i].cents * lines[i].quantity
  return sum
}

/** Finds the invoices of one customer. The name comes from the search box. */
export function invoicesOf(db, customer) {
  return db.query("SELECT id, cents FROM invoices WHERE customer = '" + customer + "'")
}
