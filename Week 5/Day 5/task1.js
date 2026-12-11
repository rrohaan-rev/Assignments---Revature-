// Task 1: JSON Round Trip
// Run with: node task1.js   (or paste into the browser console)

// 1. Create a product object with different kinds of values
const product = {
  id: 101,
  name: "Wireless Mouse",
  price: 799.5,
  inStock: true,
  tags: ["electronics", "computer", "accessory"], // an array
  createdOn: new Date(),                           // a Date object
  discount: undefined,                             // an undefined value
  getLabel() {                                     // a method (function)
    return `${this.name} - ₹${this.price}`;
  }
};

console.log("Original object:", product);
console.log("Label:", product.getLabel());

// 2. Object -> JSON string
const jsonString = JSON.stringify(product);
console.log("\nJSON string:");
console.log(jsonString);

// 3. JSON string -> new object
const parsed = JSON.parse(jsonString);
console.log("\nParsed object:", parsed);

// Quick checks to prove what changed
console.log("\ntypeof parsed.getLabel :", typeof parsed.getLabel);   // undefined
console.log("'discount' in parsed   :", "discount" in parsed);       // false
console.log("typeof parsed.createdOn:", typeof parsed.createdOn);  // string

/*
  What happened and why:

  getLabel()  -> DISAPPEARED.
                 JSON is a data-only format. It has no type for functions,
                 so JSON.stringify() silently skips any property whose value
                 is a function.

  discount    -> DISAPPEARED.
                 JSON has no "undefined" value (it only has null).
                 JSON.stringify() leaves out properties whose value is
                 undefined. (Inside an array, undefined would become null.)

  createdOn   -> Became a STRING like "2026-12-11T19:37:00.000Z".
                 JSON has no Date type. JSON.stringify() calls the Date's
                 toJSON() method, which returns an ISO-8601 string.
                 JSON.parse() does not know it was a date, so it stays a
                 plain string. To get a Date back you must do:
                     new Date(parsed.createdOn)

  id, name, price, inStock, tags -> survived unchanged, because numbers,
                 strings, booleans and arrays are all valid JSON types.
*/
