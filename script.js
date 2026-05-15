const display = document.getElementById('display');
let currentValue = '';
let previousValue = '';
let operator = null;
let shouldResetDisplay = false;

function updateDisplay(value) {
  display.textContent = value;
}

function appendNumber(number) {
  if (shouldResetDisplay) {
    currentValue = '';
    shouldResetDisplay = false;
  }
  if (number === '.' && currentValue.includes('.')) return;
  currentValue = currentValue === '0' && number !== '.' ? number : currentValue + number;
}

function chooseOperator(nextOperator) {
  if (currentValue === '') return;
  if (previousValue !== '') {
    compute();
  }
  operator = nextOperator;
  previousValue = currentValue;
  shouldResetDisplay = true;
}

function compute() {
  const prev = parseFloat(previousValue);
  const current = parseFloat(currentValue);
  if (isNaN(prev) || isNaN(current)) return;

  let result;
  switch (operator) {
    case '+':
      result = prev + current;
      break;
    case '-':
      result = prev - current;
      break;
    case '*':
      result = prev * current;
      break;
    case '/':
      result = current === 0 ? 'Error' : prev / current;
      break;
    default:
      return;
  }

  currentValue = result.toString();
  operator = null;
  previousValue = '';
  shouldResetDisplay = true;
}

function clearAll() {
  currentValue = '';
  previousValue = '';
  operator = null;
  shouldResetDisplay = false;
  updateDisplay('0');
}

function deleteLast() {
  currentValue = currentValue.slice(0, -1);
  if (currentValue === '') currentValue = '0';
}

const keys = document.querySelector('.keys');
keys.addEventListener('click', (event) => {
  const target = event.target;
  if (!target.classList.contains('key')) return;

  const action = target.dataset.action;
  const buttonValue = target.textContent;

  if (!action) {
    appendNumber(buttonValue);
    updateDisplay(currentValue);
    return;
  }

  switch (action) {
    case 'operator':
      chooseOperator(buttonValue);
      break;
    case 'equals':
      compute();
      break;
    case 'clear':
      clearAll();
      break;
    case 'delete':
      deleteLast();
      break;
  }

  if (currentValue === '') {
    updateDisplay('0');
  } else {
    updateDisplay(currentValue);
  }
});

clearAll();
