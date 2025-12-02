# 🧮 JavaScript Calculator  

A simple **command-line calculator** built in JavaScript that performs basic arithmetic operations and keeps a **history of calculations**. Perfect for learning JS, practicing functions, arrays, loops, and working with user input.  

---

## Features  

- Addition, subtraction, multiplication, and division  
- Tracks every calculation in a **history log**  
- Handles invalid inputs gracefully  
- Prevents division by zero  
- Option to view calculation history  
- Continuous input until the user quits  

---

## Installation  

1. Clone the repository:

```bash
git clone https://github.com/<your-username>/js-calculator.git
```

2. Navigate to the project folder:

```bash
cd js-calculator
```

3. Install dependencies:

```bash
npm i prompt-sync
or
npm install
```

This enables you to use the `prompt-sync` package for synchronous user input in the command line.

4. Run the calculator:

```bash
node calculator.js
```

## Usage
1. Follow the prompts to enter two numbers and select an operation.
2. View the result and choose to perform another calculation or view history.
3. Type 'q' at any prompt to exit the calculator.

## Example Usage
```
Enter the first number (or 'q' to quit): 10
Enter the second number (or 'q' to quit): 5
Select operation (+, -, *, /): +
Result: 10 + 5 = 15
Do you want to perform another calculation? (y/n): y
Enter the first number (or 'q' to quit): 8
Enter the second number (or 'q' to quit): 0
Select operation (+, -, *, /): /
Error: Division by zero is not allowed.
Do you want to perform another calculation? (y/n): n
Calculation History:
1: 10 + 5 = 15
Thank you for using the calculator!
```

---
Happy calculating! 🧮✨