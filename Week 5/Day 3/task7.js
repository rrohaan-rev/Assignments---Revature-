// Task 7: Array Operations

var numbers = [12, 5, 8, 21, 3];

// 1. sum of all elements
var sum = 0;
for (var i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i];
}
console.log("Sum: " + sum);

// 2. largest element
var largest = numbers[0];
for (var i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) {
        largest = numbers[i];
    }
}
console.log("Largest: " + largest);

// 3. new array with only even numbers using filter()
var evenNumbers = numbers.filter(function (num) {
    return num % 2 == 0;
});
console.log("Even numbers: " + evenNumbers);
