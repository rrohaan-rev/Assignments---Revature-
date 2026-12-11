// Task 4: Create a Promise - Check Stock
// Run with: node task4.js

const stock = { pen: 10, book: 3, bag: 0 };

// Returns a Promise that settles after 1 second
function checkStock(item, qty) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const available = stock[item] ?? 0;   // 0 if the item doesn't exist
      if (available >= qty) {
        resolve(`${qty} ${item}(s) available`);
      } else {
        reject(new Error(`Out of stock: ${item}`));
      }
    }, 1000);
  });
}

console.log("Checking stock...");

checkStock("pen", 5)
  .then((msg) => console.log("✔", msg))
  .catch((err) => console.log("✘", err.message))
  .finally(() => console.log("Stock check complete (pen)"));

checkStock("book", 5)
  .then((msg) => console.log("✔", msg))
  .catch((err) => console.log("✘", err.message))
  .finally(() => console.log("Stock check complete (book)"));

checkStock("bag", 1)
  .then((msg) => console.log("✔", msg))
  .catch((err) => console.log("✘", err.message))
  .finally(() => console.log("Stock check complete (bag)"));

console.log("All checks started (this line runs right away)");

/*
  Output order:
    Checking stock...
    All checks started (this line runs right away)
    ✔ 5 pen(s) available
    Stock check complete (pen)
    ✘ Out of stock: book
    Stock check complete (book)
    ✘ Out of stock: bag
    Stock check complete (bag)

  Why:
  - All synchronous code runs first. "Checking stock..." prints, the three
    calls each START a 1-second timer and immediately return a pending
    Promise, and the last console.log runs. Nothing waits.
  - About 1 second later the three timers fire in the order they were
    created (pen, book, bag). Each one resolves or rejects its Promise.
  - Then its .then() OR .catch() runs (only one of them), followed by
    .finally(), which runs whether it succeeded or failed.
  - All three run "at the same time" (in parallel), so the whole thing takes
    about 1 second in total, not 3.
*/
