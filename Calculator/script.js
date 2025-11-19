let expression = '';

function press(value) {
  expression += value;
  document.getElementById('display').textContent = expression;
}

function calculate() {
  try {
    const result = eval(expression);
    document.getElementById('display').textContent = result;
    expression = result.toString();
  } catch {
    document.getElementById('display').textContent = 'Error';
    expression = '';
  }
}

function clearDisplay() {
  expression = '';
  document.getElementById('display').textContent = '0';
}

