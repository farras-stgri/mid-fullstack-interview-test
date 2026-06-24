const { calculateOrderTotal } = require("./orderTotal");

const items = [
  { name: "Keyboard", qty: 2, price: 250000 },
  { name: "Mouse", qty: 1, price: 150000 },
  { name: "Monitor", qty: 0, price: 2000000 },
  null,
  { name: "Cable", qty: "2", price: 50000 },
];

console.log("Order total with 10% discount:");
console.log(calculateOrderTotal(items, 10));
console.log("Expected: 585000 after refactor");
