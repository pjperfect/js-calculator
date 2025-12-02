import promptSync from 'prompt-sync';
const prompt = promptSync();

const history = [];

function addToHistory(operand1, operand2, operator, result) {
    history.push({ operand1, operand2, operator, result });
}

function add(operand1, operand2) {
    const result = operand1 + operand2;
    addToHistory(operand1, operand2, '+', result);
    console.log(`${operand1} + ${operand2} = ${result}`);
}

function subtract(operand1, operand2) {
    const result = operand1 - operand2;
    addToHistory(operand1, operand2, '-', result);
    console.log(`${operand1} - ${operand2} = ${result}`);
}

function multiply(operand1, operand2) {
    const result = operand1 * operand2;
    addToHistory(operand1, operand2, '*', result);
    console.log(`${operand1} * ${operand2} = ${result}`);
}

function divide(operand1, operand2) {
    if (operand2 === 0) {
        console.log("Infinity.");
        return;
    }
    const result = operand1 / operand2;
    addToHistory(operand1, operand2, '/', result);
    console.log(`${operand1} / ${operand2} = ${result}`);
}

function displayHistory() {
    if (history.length === 0) {
        console.log("No calculations in history.");
        return;
    }
    console.log("Calculation History:");
    for (let i = 0; i < history.length; i++) {
        const entry = history[i];
        console.log(`${i + 1}: ${entry.operand1} ${entry.operator} ${entry.operand2} = ${entry.result}`);
    }
}

while (true) {
    let choice = prompt("Enter '1' to calculate, '2' to view history, or 'q' to quit: ");

    if (choice === '1') {
        let operand1 = Number(prompt("Enter the first number: "));
        if (isNaN(operand1)) {
            console.log("Invalid number.");
            continue;
        }

        let operand2 = Number(prompt("Enter the second number: "));
        if (isNaN(operand2)) {
            console.log("Invalid number.");
            continue;
        }

        let operator = prompt("Enter the operator (+, -, *, /): ");

        switch (operator) {
            case '+':
                add(operand1, operand2);
                break;
            case '-':
                subtract(operand1, operand2);
                break;
            case '*':
                multiply(operand1, operand2);
                break;
            case '/':
                divide(operand1, operand2);
                break;
            default:
                console.log("Invalid operator.");
        }

    } else if (choice === '2') {
        displayHistory();
    } else if (choice.toLowerCase() === 'q') {
        console.log("Exiting calculator.");
        break;
    } else {
        console.log("Invalid input.");
    }

    console.log("\n");
}