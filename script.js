const calculator = document.querySelector('.calculator');
const display = document.getElementById('display');
const buttons = document.querySelector('.buttons');

let firstValue = '';
let operator = '';
let secondValue = '';
let result = '';

buttons.addEventListener('click', (e) => {
    if (e.target.matches('button')) {
        const key = e.target;
        const action = key.dataset.action;
        const keyContent = key.textContent;

        if (!action) {
            if (display.textContent === '0' || result) {
                display.textContent = keyContent;
                result = '';
            } else {
                display.textContent += keyContent;
            }
        }

        if (action === 'decimal') {
            if (!display.textContent.includes('.')) {
                display.textContent += '.';
            }
        }

        if (action === 'add' || action === 'subtract' || action === 'multiply' || action === 'divide') {
            firstValue = display.textContent;
            operator = action;
            display.textContent = '0';
        }

        if (action === 'clear') {
            firstValue = '';
            operator = '';
            secondValue = '';
            result = '';
            display.textContent = '0';
        }

        if (action === 'delete') {
            display.textContent = display.textContent.slice(0, -1);
            if (display.textContent === '') {
                display.textContent = '0';
            }
        }

        if (action === 'calculate') {
            secondValue = display.textContent;
            display.textContent = calculate(firstValue, operator, secondValue);
            result = display.textContent;
        }
    }
});

function calculate(first, operator, second) {
    const firstNum = parseFloat(first);
    const secondNum = parseFloat(second);

    if (operator === 'add') {
        return firstNum + secondNum;
    }
    if (operator === 'subtract') {
        return firstNum - secondNum;
    }
    if (operator === 'multiply') {
        return firstNum * secondNum;
    }
    if (operator === 'divide') {
        return firstNum / secondNum;
    }
}