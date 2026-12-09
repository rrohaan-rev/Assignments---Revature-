// Task 1: Calculate Simple Interest

// given values
var principal = 10000;
var rate = 5;
var time = 2;

// formula: SI = (P * R * T) / 100
var simpleInterest = (principal * rate * time) / 100;

// total amount = principal + interest
var totalAmount = principal + simpleInterest;

console.log("Principal: " + principal);
console.log("Rate: " + rate + "%");
console.log("Time: " + time + " years");
console.log("Simple Interest: " + simpleInterest);
console.log("Total Amount: " + totalAmount);
