// Task 9: Student Object

var student = {
    name: "Rahul",
    rollNo: 21,
    marks: [78, 85, 92],

    // method to find the average of the marks
    getAverage: function () {
        var total = 0;
        for (var i = 0; i < this.marks.length; i++) {
            total = total + this.marks[i];
        }
        return total / this.marks.length;
    }
};

console.log("Name: " + student.name);
console.log("Roll No: " + student.rollNo);
console.log("Marks: " + student.marks);
console.log("Average: " + student.getAverage().toFixed(2));
