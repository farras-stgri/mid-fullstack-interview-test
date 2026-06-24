const test = require("node:test");
const assert = require("node:assert/strict");
const { calculateOrderTotal } = require("../src/orderTotal");

const sampleItems = [
  { name: "Keyboard", qty: 2, price: 250000 },
  { name: "Mouse", qty: 1, price: 150000 },
  { name: "Monitor", qty: 0, price: 2000000 },
  null,
  undefined,
  { name: "Cable", qty: "2", price: 50000 },
  { name: "Adapter", qty: 1, price: "100000" },
  { name: "Invalid Qty", qty: -1, price: 200000 },
];

test("calculates total from valid items only without discount", () => {
  assert.equal(calculateOrderTotal(sampleItems), 650000);
});

test("applies valid discount percentage", () => {
  assert.equal(calculateOrderTotal(sampleItems, 10), 585000);
});

test("ignores discount less than 0", () => {
  assert.equal(calculateOrderTotal(sampleItems, -10), 650000);
});

test("ignores discount greater than 100", () => {
  assert.equal(calculateOrderTotal(sampleItems, 150), 650000);
});

test("ignores non-number discount", () => {
  assert.equal(calculateOrderTotal(sampleItems, "10"), 650000);
});

test("returns 0 for empty array", () => {
  assert.equal(calculateOrderTotal([], 10), 0);
});

test("returns 0 for null input", () => {
  assert.equal(calculateOrderTotal(null, 10), 0);
});

test("returns 0 for undefined input", () => {
  assert.equal(calculateOrderTotal(undefined, 10), 0);
});

test("returns 0 for non-array input", () => {
  assert.equal(calculateOrderTotal("invalid", 10), 0);
});

test("allows item with price 0", () => {
  const items = [
    { name: "Free Item", qty: 2, price: 0 },
    { name: "Paid Item", qty: 1, price: 100000 },
  ];

  assert.equal(calculateOrderTotal(items), 100000);
});
