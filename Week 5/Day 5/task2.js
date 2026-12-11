// Task 2: Valid or Invalid JSON?
// Run with: node task2.js

// Returns true if `text` is valid JSON, false otherwise
function isValidJSON(text) {
  try {
    JSON.parse(text);          // throws a SyntaxError if the text is not valid JSON
    return true;
  } catch (err) {
    console.log("   Error:", err.message);
    return false;
  }
}

const tests = [
  '{"name": "Asha", "age": 25}',   // 1
  "{'name': 'Asha'}",              // 2
  '{"name": "Asha", "age": 25,}',  // 3
  '[1, 2, 3]',                     // 4
  '{name: "Asha"}'                 // 5
];

tests.forEach((text, i) => {
  console.log(`Test ${i + 1}: ${text}`);
  console.log(`   Valid? ${isValidJSON(text)}\n`);
});

/*
  Results and the JSON rule each invalid string breaks:

  1. '{"name": "Asha", "age": 25}'   -> VALID
  2. "{'name': 'Asha'}"              -> INVALID
       Rule: strings and keys must use DOUBLE quotes ("...").
       Single quotes are not allowed in JSON.
  3. '{"name": "Asha", "age": 25,}'  -> INVALID
       Rule: no trailing comma after the last item in an object or array.
  4. '[1, 2, 3]'                     -> VALID
       (an array is allowed as the top-level JSON value)
  5. '{name: "Asha"}'                -> INVALID
       Rule: every key must be a string in double quotes ("name").
       Unquoted keys work in JS objects but NOT in JSON.
*/
