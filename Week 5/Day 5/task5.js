// Task 5: Promise Chaining - Checkout Flow
// Run with: node task5.js

// Step 1: log in -> resolves with a user object
function login(username) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!username) {
        reject(new Error("Login failed: username is empty"));
      } else {
        console.log(`  [login] ${username} logged in`);
        resolve({ id: 1, name: username });
      }
    }, 500);
  });
}

// Step 2: get the cart for that user -> resolves with an array of items
function getCart(user) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`  [getCart] loading cart for user #${user.id}`);
      resolve([
        { item: "Pen", price: 20, qty: 5 },
        { item: "Book", price: 350, qty: 2 },
        { item: "Bag", price: 900, qty: 1 }
      ]);
    }, 500);
  });
}

// Step 3: place the order -> resolves with a receipt string
function placeOrder(cart) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("  [placeOrder] placing order");
      const count = cart.reduce((n, it) => n + it.qty, 0);
      const total = cart.reduce((sum, it) => sum + it.price * it.qty, 0);
      resolve(`Receipt: ${cart.length} products, ${count} items, total ₹${total}`);
    }, 500);
  });
}

// The chain: each .then() receives what the previous step resolved with.
// A single .catch() at the end handles an error from ANY step.
function checkout(username) {
  console.log(`\nCheckout for "${username}"`);
  return login(username)
    .then((user) => getCart(user))     // user  -> cart
    .then((cart) => placeOrder(cart))  // cart  -> receipt
    .then((receipt) => console.log("  ✔", receipt))
    .catch((err) => console.log("  ✘", err.message));
}

// Run the valid case first, then the empty username
checkout("Asha").then(() => checkout(""));

/*
  With "Asha": login -> getCart -> placeOrder -> receipt printed.

  With "": login() rejects. A rejected Promise skips every .then() below it
  and jumps straight to the nearest .catch(). That is why "[getCart]" and
  "[placeOrder]" are NOT printed in the second run, only the error message.
*/
