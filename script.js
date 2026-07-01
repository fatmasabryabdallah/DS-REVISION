const stack = [];
const stackItems = document.getElementById('stackItems');
const input = document.getElementById('stackInput');
const pushBtn = document.getElementById('pushBtn');
const popBtn = document.getElementById('popBtn');

function renderStack() {
  if (stack.length === 0) {
    stackItems.innerHTML = 'STACK';
    return;
  }
  stackItems.innerHTML = stack
    .slice()
    .reverse()
    .map(item => `<div class="stack-item">${item}</div>`)
    .join('');
}

pushBtn.addEventListener('click', () => {
  const value = input.value.trim();
  if (!value) {
    input.focus();
    return;
  }
  stack.push(value);
  input.value = '';
  renderStack();
});

popBtn.addEventListener('click', () => {
  if (stack.length === 0) return;
  stack.pop();
  renderStack();
});

renderStack();
