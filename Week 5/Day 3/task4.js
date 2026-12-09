// Task 4: Grade Calculator

var marks = 82;

// check that marks are between 0 and 100
if (marks < 0 || marks > 100) {
    console.log("Invalid marks");
} else if (marks >= 90) {
    console.log("Marks: " + marks + ", Grade: A");
} else if (marks >= 75) {
    console.log("Marks: " + marks + ", Grade: B");
} else if (marks >= 50) {
    console.log("Marks: " + marks + ", Grade: C");
} else {
    console.log("Marks: " + marks + ", Grade: Fail");
}
