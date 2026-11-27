const form = document.querySelector('#calculadora');
const area = document.querySelector('#superficie');
const resultado = document.querySelector('#estimacion');
const formato = new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'USD', currencyDisplay: 'code', maximumFractionDigits: 0 });
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const precio = 10603.9932869831 + 115.283961759626 * area.valueAsNumber;
  resultado.textContent = formato.format(precio);
});
