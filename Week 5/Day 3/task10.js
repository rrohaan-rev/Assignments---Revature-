// Task 10: Employee and PermanentEmployee - Inheritance

// parent class
class Employee {
    constructor(name, id, salary) {
        this.name = name;
        this.id = id;
        this.salary = salary;
    }

    displayDetails() {
        console.log("Name: " + this.name);
        console.log("ID: " + this.id);
        console.log("Salary: " + this.salary);
    }
}

// child class that extends Employee
class PermanentEmployee extends Employee {
    constructor(name, id, salary, bonus) {
        // call the parent constructor
        super(name, id, salary);
        this.bonus = bonus;
    }

    // override the parent method
    displayDetails() {
        console.log("Name: " + this.name);
        console.log("ID: " + this.id);
        console.log("Salary: " + this.salary);
        console.log("Bonus: " + this.bonus);
        console.log("Total Salary: " + (this.salary + this.bonus));
    }
}

// create objects of both classes
var emp1 = new Employee("Amit", 101, 30000);
var emp2 = new PermanentEmployee("Priya", 102, 40000, 5000);

console.log("--- Employee ---");
emp1.displayDetails();

console.log("--- Permanent Employee ---");
emp2.displayDetails();
