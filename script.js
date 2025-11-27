//Calculator Items
const displayPrevious = document.querySelector('.previous-operand');
const displayCurrent = document.querySelector('.current-operand');
const numberButtons = document.querySelectorAll('.btn-number');
const operatorButtons = document.querySelectorAll('.btn-operator');
const equalsButton = document.querySelector('.btn-equals');
const clearButton = document.querySelector('.btn-clear');
const deleteButton = document.querySelector('.btn-delete');
const dotButton = document.querySelector('.btn-dot');

// Variáveis de estado
let currentOperand = '0';
let previousOperand = '';
let operation = null;
let resetScreen = false;

// Atualizar display
function updateDisplay() {
    displayCurrent.textContent = currentOperand;
    displayPrevious.textContent = previousOperand;
}

// Adicionar número
function appendNumber(number) {
    if (currentOperand === '0' || resetScreen) {
        currentOperand = number;
        resetScreen = false;
    } else {
        currentOperand += number;
    }
}

// Adicionar ponto decimal
function appendDecimal() {
    if (resetScreen) {
        currentOperand = '0.';
        resetScreen = false;
        return;
    }

    if (!currentOperand.includes('.')) {
        currentOperand += '.';
    }
}

// Escolher operação
function chooseOperation(op) {
    if (currentOperand === '') return;

    if (previousOperand !== '') {
        calculate();
    }

    operation = op;
    previousOperand = `${currentOperand} ${getOperationSymbol(op)}`;
    resetScreen = true;
}

// Calcular resultado
function calculate() {
    let computation;
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);

    if (isNaN(prev) || isNaN(current)) return;

    switch (operation) {
        case '+':
            computation = prev + current;
            break;
        case '-':
            computation = prev - current;
            break;
        case '×':
            computation = prev * current;
            break;
        case '÷':
            if (current === 0) {
                alert('Erro: Divisão por zero!');
                clear();
                return;
            }
            computation = prev / current;
            break;
        case '%':
            computation = prev % current;
            break;
        default:
            return;
    }

    currentOperand = formatResult(computation);
    operation = null;
    previousOperand = '';
    resetScreen = true;
}

// Formatar resultado
function formatResult(result) {
    if (!isFinite(result)) return 'Erro';

    // Limitar casas decimais para números muito grandes
    if (result.toString().length > 10) {
        return Number(result.toPrecision(10)).toString();
    }

    return result.toString();
}

// Limpar calculadora
function clear() {
    currentOperand = '0';
    previousOperand = '';
    operation = null;
}

// Deletar último dígito
function deleteNumber() {
    if (currentOperand.length === 1) {
        currentOperand = '0';
    } else {
        currentOperand = currentOperand.slice(0, -1);
    }
}

// Obter símbolo da operação para exibição
function getOperationSymbol(op) {
    switch (op) {
        case '+': return '+';
        case '-': return '-';
        case '×': return '×';
        case '÷': return '÷';
        case '%': return '%';
        default: return '';
    }
}

// Event listeners para números
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        appendNumber(button.textContent);
        updateDisplay();
    });
});

// Event listener para ponto decimal
dotButton.addEventListener('click', () => {
    appendDecimal();
    updateDisplay();
});

// Event listeners para operadores
operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        chooseOperation(button.textContent);
        updateDisplay();
    });
});

// Event listener para igual
equalsButton.addEventListener('click', () => {
    calculate();
    updateDisplay();
});

// Event listener para limpar
clearButton.addEventListener('click', () => {
    clear();
    updateDisplay();
});

// Event listener para deletar
deleteButton.addEventListener('click', () => {
    deleteNumber();
    updateDisplay();
});

// Suporte a teclado
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') {
        appendNumber(e.key);
        updateDisplay();
    } else if (e.key === '.') {
        appendDecimal();
        updateDisplay();
    } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        let op = e.key;
        if (op === '*') op = '×';
        if (op === '/') op = '÷';
        chooseOperation(op);
        updateDisplay();
    } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculate();
        updateDisplay();
    } else if (e.key === 'Backspace') {
        deleteNumber();
        updateDisplay();
    } else if (e.key === 'Escape') {
        clear();
        updateDisplay();
    }
});

// Inicializar display
updateDisplay();