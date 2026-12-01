const randomRead = document.querySelector('[data-random]');
if (randomRead) {
  const choices = randomRead.dataset.random.split(' ');
  const chooseEntry = () => {
    randomRead.href = choices[Math.floor(Math.random() * choices.length)];
  };
  chooseEntry();
  window.addEventListener('pageshow', chooseEntry);
}

const ruleBand = document.querySelector('[data-rules]');
if (ruleBand) {
  const rules = JSON.parse(ruleBand.dataset.rules);
  const number = ruleBand.querySelector('[data-rule-number]');
  const text = ruleBand.querySelector('[data-rule-text]');
  let current = 0;
  ruleBand.querySelector('.rule-controls').hidden = false;
  ruleBand.querySelectorAll('[data-step]').forEach((button) => {
    button.addEventListener('click', () => {
      current = (current + Number(button.dataset.step) + rules.length) % rules.length;
      number.textContent = String(current + 1);
      text.textContent = rules[current];
      ruleBand.classList.toggle('long-rule', rules[current].length > 65);
    });
  });
}
