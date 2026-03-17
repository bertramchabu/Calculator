let expression = '';
let justCalculated = false;

function updateDisplay() {
  document.getElementById('expression').textContent = expression;
}

function appendNum(num) {
  if (justCalculated) { expression = ''; justCalculated = false; }
  expression += num;
  updateDisplay();
  document.getElementById('result').textContent = expression;
}

function appendOp(op) {
  justCalculated = false;
  const lastChar = expression.slice(-1);
  if (['+', '-', '×', '÷', '%'].includes(lastChar)) {
    expression = expression.slice(0, -1);
  }
  expression += ` ${op} `;
  updateDisplay();
}

function appendDecimal() {
  const parts = expression.split(/[\+\-\×\÷\%]/);
  const lastPart = parts[parts.length - 1];
  if (!lastPart.includes('.')) {
    expression += lastPart === '' ? '0.' : '.';
    updateDisplay();
    document.getElementById('result').textContent = expression;
  }
}

function clearAll() {
  expression = '';
  document.getElementById('expression').textContent = '';
  document.getElementById('result').textContent = '0';
}

function toggleSign() {
  if (expression && !isNaN(parseFloat(expression))) {
    expression = String(parseFloat(expression) * -1);
    updateDisplay();
    document.getElementById('result').textContent = expression;
  }
}

function calculate() {
  if (!expression) return;
  try {
    document.getElementById('expression').textContent = expression + ' =';
    const sanitized = expression.replace(/÷/g, '/').replace(/×/g, '*').replace(/%/g, '/100');
    const result = Function('"use strict"; return (' + sanitized + ')')();
    const rounded = Math.round(result * 1e10) / 1e10;
    document.getElementById('result').textContent = rounded;
    expression = String(rounded);
    justCalculated = true;
  } catch {
    document.getElementById('result').textContent = 'Error';
    expression = '';
  }
}

document.addEventListener('keydown', e => {
  if (e.key >= '0' && e.key <= '9') appendNum(e.key);
  else if (e.key === '+') appendOp('+');
  else if (e.key === '-') appendOp('-');
  else if (e.key === '*') appendOp('×');
  else if (e.key === '/') { e.preventDefault(); appendOp('÷'); }
  else if (e.key === '%') appendOp('%');
  else if (e.key === '.') appendDecimal();
  else if (e.key === 'Enter' || e.key === '=') calculate();
  else if (e.key === 'Escape') clearAll();
  else if (e.key === 'Backspace') { expression = expression.trimEnd().slice(0, -1).trimEnd(); updateDisplay(); }
});
