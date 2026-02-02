// Calculator state
const calculator = {
    displayValue: '0',
    firstOperand: null,
    waitingForSecondOperand: false,
    operator: null,
    previousOperand: ''
};

// DOM Elements
const currentOperandElement = document.getElementById('currentOperand');
const previousOperandElement = document.getElementById('previousOperand');
const themeButtons = document.querySelectorAll('.theme-btn');
const buttons = document.querySelectorAll('.buttons-grid button');

// Update the display
function updateDisplay() {
    currentOperandElement.textContent = calculator.displayValue;
    previousOperandElement.textContent = calculator.previousOperand;
}

// Reset calculator
function resetCalculator() {
    calculator.displayValue = '0';
    calculator.firstOperand = null;
    calculator.waitingForSecondOperand = false;
    calculator.operator = null;
    calculator.previousOperand = '';
    updateDisplay();
}

// Handle number input
function inputNumber(number) {
    const { displayValue, waitingForSecondOperand } = calculator;
    
    if (waitingForSecondOperand) {
        calculator.displayValue = number;
        calculator.waitingForSecondOperand = false;
    } else {
        calculator.displayValue = displayValue === '0' ? number : displayValue + number;
    }
    updateDisplay();
}

// Handle decimal input
function inputDecimal() {
    if (calculator.waitingForSecondOperand) {
        calculator.displayValue = '0.';
        calculator.waitingForSecondOperand = false;
        updateDisplay();
        return;
    }
    
    if (!calculator.displayValue.includes('.')) {
        calculator.displayValue += '.';
        updateDisplay();
    }
}

// Handle operator input
function handleOperator(nextOperator) {
    const { firstOperand, displayValue, operator } = calculator;
    const inputValue = parseFloat(displayValue);
    
    if (operator && calculator.waitingForSecondOperand) {
        calculator.operator = nextOperator;
        calculator.previousOperand = `${firstOperand} ${nextOperator}`;
        updateDisplay();
        return;
    }
    
    if (firstOperand === null && !isNaN(inputValue)) {
        calculator.firstOperand = inputValue;
    } else if (operator) {
        const result = performCalculation();
        calculator.displayValue = `${parseFloat(result.toFixed(7))}`;
        calculator.firstOperand = result;
    }
    
    calculator.waitingForSecondOperand = true;
    calculator.operator = nextOperator;
    calculator.previousOperand = `${calculator.displayValue} ${nextOperator}`;
    updateDisplay();
}

// Perform calculation
function performCalculation() {
    const { firstOperand, displayValue, operator } = calculator;
    const inputValue = parseFloat(displayValue);
    
    if (isNaN(firstOperand) || isNaN(inputValue)) return 0;
    
    switch (operator) {
        case '+':
            return firstOperand + inputValue;
        case '-':
            return firstOperand - inputValue;
        case '×':
            return firstOperand * inputValue;
        case '÷':
            if (inputValue === 0) {
                alert("Cannot divide by zero!");
                return firstOperand;
            }
            return firstOperand / inputValue;
        default:
            return inputValue;
    }
}

// Calculate percentage
function calculatePercentage() {
    const currentValue = parseFloat(calculator.displayValue);
    calculator.displayValue = (currentValue / 100).toString();
    updateDisplay();
}

// Delete last character
function deleteLastCharacter() {
    if (calculator.displayValue.length > 1) {
        calculator.displayValue = calculator.displayValue.slice(0, -1);
    } else {
        calculator.displayValue = '0';
    }
    updateDisplay();
}

// Handle equals operation
function handleEquals() {
    if (calculator.operator && calculator.firstOperand !== null && !calculator.waitingForSecondOperand) {
        const result = performCalculation();
        calculator.displayValue = `${parseFloat(result.toFixed(7))}`;
        calculator.previousOperand = `${calculator.firstOperand} ${calculator.operator} ${parseFloat(calculator.displayValue)} =`;
        calculator.firstOperand = null;
        calculator.operator = null;
        calculator.waitingForSecondOperand = false;
        updateDisplay();
    }
}

// Theme switching
function setTheme(themeName) {
    document.body.className = themeName;
    
    // Save theme preference
    localStorage.setItem('calculatorTheme', themeName);
    
    // Update active button state
    themeButtons.forEach(btn => {
        const btnTheme = btn.id.replace('Theme', '').toLowerCase();
        btn.style.opacity = btnTheme === themeName.split('-')[0] ? '1' : '0.6';
        btn.style.transform = btnTheme === themeName.split('-')[0] ? 'scale(1.1)' : 'scale(1)';
    });
}

// Handle keyboard input
function handleKeyboardInput(event) {
    const { key } = event;
    
    // Numbers 0-9
    if (key >= '0' && key <= '9') {
        inputNumber(key);
        return;
    }
    
    // Operators
    switch (key) {
        case '+':
            handleOperator('+');
            break;
        case '-':
            handleOperator('-');
            break;
        case '*':
            handleOperator('×');
            break;
        case '/':
            event.preventDefault();
            handleOperator('÷');
            break;
        case '.':
            inputDecimal();
            break;
        case 'Enter':
        case '=':
            event.preventDefault();
            handleEquals();
            break;
        case 'Escape':
            resetCalculator();
            break;
        case 'Backspace':
            deleteLastCharacter();
            break;
        case '%':
            calculatePercentage();
            break;
    }
}

// Add button animation
function animateButton(button) {
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = '';
    }, 150);
}

// Initialize event listeners
function initEventListeners() {
    // Button click listeners
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            animateButton(e.currentTarget);
            
            const { number, operation, action } = e.currentTarget.dataset;
            
            if (number) {
                inputNumber(number);
            } else if (operation) {
                handleOperator(operation);
            } else if (action) {
                switch (action) {
                    case 'clear':
                        resetCalculator();
                        break;
                    case 'delete':
                        deleteLastCharacter();
                        break;
                    case 'decimal':
                        inputDecimal();
                        break;
                    case 'equals':
                        handleEquals();
                        break;
                    case 'percentage':
                        calculatePercentage();
                        break;
                }
            }
        });
    });
    
    // Theme buttons
    themeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const theme = button.id.replace('Theme', '').toLowerCase();
            setTheme(theme + '-theme');
        });
    });
    
    // Keyboard support
    document.addEventListener('keydown', handleKeyboardInput);
    
    // Load saved theme
    const savedTheme = localStorage.getItem('calculatorTheme') || 'dark-theme';
    setTheme(savedTheme);
}

// Initialize the calculator
function initCalculator() {
    resetCalculator();
    initEventListeners();
    console.log('Modern Calculator initialized! 🎉');
}

// Initialize when the page loads
document.addEventListener('DOMContentLoaded', initCalculator);