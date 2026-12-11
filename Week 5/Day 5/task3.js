// Task 3: Read Nested JSON
// Run with: node task3.js

// The order as it would arrive from a Spring Boot back end (a JSON string)
const orderJSON = '{"orderId": 1042, "customer": {"name": "Ravi", "city": "Pune"},' +
  '"items": [{"item": "Pen", "price": 20, "qty": 5},' +
  '{"item": "Book", "price": 350, "qty": 2},' +
  '{"item": "Bag", "price": 900, "qty": 1}]}';

// Turn the JSON string into a real JS object
const order = JSON.parse(orderJSON);

// 1. Customer's name and city (nested object -> dot notation)
console.log(`Customer: ${order.customer.name}, City: ${order.customer.city}`);

// 2. Each item as "Pen × 5 = ₹100" using map() and a template literal
const itemLines = order.items.map(
  (it) => `${it.item} × ${it.qty} = ₹${it.price * it.qty}`
);
itemLines.forEach((line) => console.log(line));

// 3. Order total using reduce()
//    sum starts at 0, and for every item we add price * qty
const total = order.items.reduce((sum, it) => sum + it.price * it.qty, 0);
console.log(`Order total: ₹${total}`); // 100 + 700 + 900 = ₹1700

// 4. Add a status property and print as formatted JSON (2-space indent)
order.status = "PLACED";
console.log("\nUpdated order:");
console.log(JSON.stringify(order, null, 2));
