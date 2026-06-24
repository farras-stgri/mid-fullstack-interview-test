# Refactor Messy Function - Live Coding Test

This repository contains a 15-minute live coding test for a **Mid Fullstack Developer** candidate.

The goal is to assess how the candidate reads existing code, refactors messy logic, handles edge cases, writes simple tests, and explains their decisions.

---

## Scenario

You are given an existing function used to calculate the total amount of items in an order.

The current function works for simple cases, but it is not safe and does not handle invalid data properly.

Your task is to refactor the function and improve its reliability.

---

## Time Limit

15 minutes

---

## Candidate Task

Open this file:

```txt
src/orderTotal.js
```

Refactor the function inside it.

You may change the function name, structure, and implementation, but make sure the tests still pass.

---

## Requirements

The function should:

1. Calculate the total price from a list of items.
2. Ignore items with quantity less than or equal to `0`.
3. Ignore invalid items, such as:
   - `null` item
   - `undefined` item
   - missing quantity
   - missing price
   - non-number quantity
   - non-number price
4. Apply discount if provided.
5. Return `0` if the input is empty or invalid.
6. Ignore discount if it is invalid, less than `0`, or greater than `100`.

---

## Example Data

```js
const items = [
  { name: "Keyboard", qty: 2, price: 250000 },
  { name: "Mouse", qty: 1, price: 150000 },
  { name: "Monitor", qty: 0, price: 2000000 },
  null,
  { name: "Cable", qty: "2", price: 50000 },
];
```

Expected valid items:

```js
{ name: "Keyboard", qty: 2, price: 250000 }
{ name: "Mouse", qty: 1, price: 150000 }
```

Calculation:

```txt
Keyboard = 2 * 250000 = 500000
Mouse = 1 * 150000 = 150000

Subtotal = 650000
Discount 10% = 65000

Final Total = 585000
```

---

## How to Run

Install Node.js version 18 or newer.

Then run:

```bash
npm install
npm test
```

You can also run the demo:

```bash
npm start
```

---

## Files

```txt
src/orderTotal.js          Candidate refactors this file
src/demo.js                Small demo runner
test/orderTotal.test.js    Test cases
docs/INTERVIEWER_GUIDE.md  Scoring guide and suggested answer
```

---

## Notes for Candidate

You are encouraged to explain your thought process while coding.

Focus on:

- clean code
- readable naming
- validation
- edge cases
- simple maintainable logic
