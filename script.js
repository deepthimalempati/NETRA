"use strict";
// Add
function add() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);
    let result = a + b;
    document.getElementById("result").innerText = "Result: " + result;
}
// Subtract
function subtract() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);
    let result = a - b;
    document.getElementById("result").innerText = "Result: " + result;
}
// Multiply
function multiply() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);
    let result = a * b;
    document.getElementById("result").innerText = "Result: " + result;
}
// Divide
function divide() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);
    if (b === 0) {
        document.getElementById("result").innerText = "Cannot divide by zero";
    }
    else {
        let result = a / b;
        document.getElementById("result").innerText = "Result: " + result;
    }
}
