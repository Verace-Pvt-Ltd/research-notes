(() => {
  const panel = document.getElementById('cooldown');
  const fields = [...panel.querySelectorAll('input')];
  const result = panel.querySelector('output');
  function compare() {
    if (fields.some(field => !field.validity.valid)) {
      result.textContent = 'Enter all four readings in °C.';
      return;
    }
    const [a, b, c, d] = fields.map(field => field.valueAsNumber);
    const drops = [a - b, c - d].map(x => Math.round(x * 10));
    const describe = n => n === 0 ? 'unchanged' : (Math.abs(n) / 10).toFixed(1) + ' °C ' + (n > 0 ? 'cooler' : 'warmer');
    result.textContent = 'A  ·  ' + describe(drops[0]) + '     /     B  ·  ' + describe(drops[1]);
  }
  panel.addEventListener('input', compare);
  panel.querySelector('button').onclick = () => {
    fields.forEach(field => field.value = field.placeholder);
    compare();
  };
  compare();
})();
