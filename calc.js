class Calculator {
    constructor() {
        this.result = 0;
        this.currentInput = '';
        this.operation = null;
        this.previousValue = null;
    }

    add(num) {
        // Prevent multiple decimals
        if (num === '.' && this.currentInput.includes('.')) return this.currentInput;

        this.currentInput += num;
        return this.currentInput;
    }

    setOperation(op) {
        if (this.currentInput === '') return;

        if (this.previousValue === null) {
            this.previousValue = parseFloat(this.currentInput);
        } else {
            this.previousValue = this.calculate();
        }

        this.operation = op;
        this.currentInput = '';
    }

    calculate() {
        if (this.operation === null || this.currentInput === '') return;

        const current = parseFloat(this.currentInput);
        let result = this.previousValue;

        switch (this.operation) {
            case '+':
                result += current;
                break;
            case '-':
                result -= current;
                break;
            case '*':
                result *= current;
                break;
            case '/':
                if (current === 0) {
                    this.clear();
                    return 'Error';
                }
                result /= current;
                break;
        }

        this.result = result;
        this.currentInput = result.toString();
        this.operation = null;
        this.previousValue = null;

        return this.result;
    }

    clear() {
        this.result = 0;
        this.currentInput = '';
        this.operation = null;
        this.previousValue = null;
    }
}

// Instantiate calculator
const calc = new Calculator();

// UI Logic
const display = document.getElementById('display');

function updateDisplay(value) {
    display.innerText = (value ?? calc.currentInput) || '0';
}

function appendNumber(num) {
    updateDisplay(calc.add(num));
}

function appendOperator(op) {
    calc.setOperation(op);
    updateDisplay(calc.previousValue);
}

function calculate() {
    const result = calc.calculate();
    updateDisplay(result);
}

function clearDisplay() {
    calc.clear();
    updateDisplay('0');
}

function deleteLast() {
    calc.currentInput = calc.currentInput.slice(0, -1);
    updateDisplay(calc.currentInput || '0');
}