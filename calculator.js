const args = process.argv.slice(2);

const operation = args[0];
const a = Number(args[1]);
const b = Number(args[2]);

if (!operation || Number.isNaN(a) || Number.isNaN(b)) {
    console.log("Usage: node calculator.js add 10 5");
    process.exit();
}

let result;

switch (operation.toLowerCase()) {
    case "add":
        result = a + b;
        break;

    case "subtract":
        result = a - b;
        break;

    case "multiply":
        result = a * b;
        break;

    case "divide":
        if (b === 0) {
            console.log("Cannot divide by zero.");
            process.exit();
        }
        result = a / b;
        break;

    default:
        console.log("Invalid operation.");
        console.log("Use add, subtract, multiply or divide.");
        process.exit();
}

console.log("Result:", result);