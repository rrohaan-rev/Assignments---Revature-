// Task 5: Factorial of a Number

// function to find factorial using a for loop
function factorial(n) {
    var result = 1;
    for (var i = 1; i <= n; i++) {
        result = result * i;
    }
    return result;
}

console.log("Factorial of 5 is " + factorial(5));
console.log("Factorial of 0 is " + factorial(0));
