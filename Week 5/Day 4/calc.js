function add(a, b) {
    return a + b;
}

function sub(a, b) {
    return a - b;
}

function mult(a, b) {
    return a * b;
}

function div(a, b) {
    return a / b;
}

function calc(a, b, operate) {
    console.log(operate(a, b));
}

calc(45, 8, add);
calc(45, 8, sub);
calc(45, 8, mult);
calc(45, 8, div);