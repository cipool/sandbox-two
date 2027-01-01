import assert from "node:assert/strict"
import { test } from "node:test"
import { dollars } from "./currency.mjs"

test("writes cents as dollars", () => {
  assert.equal(dollars(0), "0.00")
  assert.equal(dollars(5), "0.05")
  assert.equal(dollars(1205), "12.05")
})

test("refuses anything but whole cents, zero or more", () => {
  for (const wrong of [-1, 1.5, NaN, Infinity, "5", null, undefined]) assert.throws(() => dollars(wrong), RangeError)
})
