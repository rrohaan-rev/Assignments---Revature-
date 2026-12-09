// Task 6: Reverse a String

function reverseString(str) {
    var reversed = "";
    // start from the last character and go backwards
    for (var i = str.length - 1; i >= 0; i--) {
        reversed = reversed + str[i];
    }
    return reversed;
}

console.log("Original: hello");
console.log("Reversed: " + reverseString("hello"));
