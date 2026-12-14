export {};

// =====================================================
// Part A: Numeric enums
// =====================================================

// Task 1: Default numbering
// No values given, so TypeScript numbers them 0, 1, 2, 3.
enum Direction {
  Up,
  Down,
  Left,
  Right,
}

console.log("1.", Direction.Up, Direction.Down, Direction.Left, Direction.Right);

// Task 2: Setting your own numbers
// Low starts at 1, so Medium becomes 2 and High becomes 3.
enum Priority {
  Low = 1,
  Medium,
  High,
}

enum HttpStatus {
  OK = 200,
  NotFound = 404,
  ServerError = 500,
}

console.log("2.", Priority.Low, Priority.Medium, Priority.High, "|", HttpStatus.NotFound);

// Task 3: Reverse mapping
// Numeric enums work both ways: name -> number AND number -> name.
console.log("3.", Direction[2]);

const savedPriority = 3; // pretend this came from a database
console.log("3.", "Saved value 3 means:", Priority[savedPriority]);

// Task 4: Using a numeric enum in a function
// Enum values are numbers, so >= works.
function isUrgent(priority: Priority): boolean {
  return priority >= Priority.High;
}

console.log("4.", isUrgent(Priority.Low), isUrgent(Priority.High));

// Error: Argument of type '"High"' is not assignable to parameter of type 'Priority'.
// isUrgent("High");

// =====================================================
// Part B: String enums
// =====================================================

// Task 5: A string enum
// Every member must get a string value.
enum OrderStatus {
  Pending = "PENDING",
  Shipped = "SHIPPED",
  Delivered = "DELIVERED",
}

let status: OrderStatus = OrderStatus.Pending;
status = OrderStatus.Shipped;
console.log("5.", status);

// Error: Type '"SHIPPED"' is not assignable to type 'OrderStatus'.
// Even though the text matches, only enum members are allowed.
// status = "SHIPPED";

// Task 6: A switch over a string enum
function getMessage(s: OrderStatus): string {
  switch (s) {
    case OrderStatus.Pending:
      return "Your order is being prepared";
    case OrderStatus.Shipped:
      return "Your order is on the way";
    case OrderStatus.Delivered:
      return "Your order has arrived";
  }
}

console.log("6.", getMessage(OrderStatus.Shipped));

// Task 7: Listing the values
console.log("7.", Object.values(OrderStatus));

// Numeric enums also store the reverse mappings, so the number keys show up too.
console.log("7.", Object.keys(Direction));

// Keep only the keys that are NOT numbers.
const directionNames = Object.keys(Direction).filter((key) => isNaN(Number(key)));
console.log("7.", directionNames);

// Task 8: Checking a plain string
// Data from an API or form is just a string, so check it before trusting it.
function toOrderStatus(input: string): OrderStatus | undefined {
  const allStatuses = Object.values(OrderStatus) as string[];
  if (allStatuses.includes(input)) {
    return input as OrderStatus;
  }
  return undefined;
}

console.log("8.", toOrderStatus("DELIVERED"), toOrderStatus("LOST"));

// =====================================================
// Think about it
// =====================================================
// Numeric enum: use it when the ORDER or SIZE matters. In Task 4 we could
// compare priorities with >=, and in Task 3 a small number saved in a
// database could be turned back into a name. Good for levels, ranks and
// codes that already are numbers (like HTTP status codes).
//
// String enum: use it when people or other systems will READ the value.
// A log file or API response showing "SHIPPED" is clear on its own, while
// a numeric enum would just show 1, which means nothing without the code.
// String values also stay the same if you reorder or add members, so
// saved data never quietly changes meaning.
