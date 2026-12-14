// Add
function add(): void {
    let a: number = Number(
        (document.getElementById("num1") as HTMLInputElement).value
    );
    let b: number = Number(
        (document.getElementById("num2") as HTMLInputElement).value
    );
    let result: number = a + b;
    document.getElementById("result")!.innerText = "Result: " + result;
}

// Subtract
function subtract(): void {
    let a: number = Number(
        (document.getElementById("num1") as HTMLInputElement).value
    );
    let b: number = Number(
        (document.getElementById("num2") as HTMLInputElement).value
    );
    let result: number = a - b;
    document.getElementById("result")!.innerText = "Result: " + result;
}

// Multiply
function multiply(): void {
    let a: number = Number(
        (document.getElementById("num1") as HTMLInputElement).value
    );
    let b: number = Number(
        (document.getElementById("num2") as HTMLInputElement).value
    );
    let result: number = a * b;
    document.getElementById("result")!.innerText = "Result: " + result;
}

// Divide
function divide(): void {
    let a: number = Number(
        (document.getElementById("num1") as HTMLInputElement).value
    );
    let b: number = Number(
        (document.getElementById("num2") as HTMLInputElement).value
    );
    if (b === 0) {
        document.getElementById("result")!.innerText = "Cannot divide by zero";
    } else {
        let result: number = a / b;
        document.getElementById("result")!.innerText = "Result: " + result;
    }
}

