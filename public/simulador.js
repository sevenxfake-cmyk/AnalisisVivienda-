const area = document.querySelector('#superficie');
const deslizador = document.querySelector('#deslizador');
const banda = document.querySelector('#banda');
const resultado = document.querySelector('#estimacion');
const intervalo = document.querySelector('#intervalo');
const grafico = document.querySelector('#grafico');
const ctx = grafico.getContext('2d');
const modelo = window.modeloViviendas;
const moneda = new Intl.NumberFormat('es-PE', { maximumFractionDigits: 0 });
const minimo = Number(area.min);
const maximo = Number(area.max);
const metros = document.querySelector('#metros');
const formatoMetros = new Intl.NumberFormat('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
let seleccion = area.valueAsNumber;

function estimar(x) {
  const precio = modelo.intercept + modelo.slope * x;
  const amplitud = modelo.critical * modelo.rse * Math.sqrt(
    1 + 1 / modelo.points.length + (x - modelo.center) ** 2 / modelo.ssx
  );
  return [precio, precio - amplitud, precio + amplitud];
}

function dibujar() {
  const [precio, inferior, superior] = estimar(seleccion);
  metros.textContent = area.validity.valid ? formatoMetros.format(seleccion * 0.09290304) + ' m²' : '— m²';
  resultado.textContent = 'USD ' + moneda.format(precio);
  intervalo.textContent = 'USD ' + moneda.format(inferior) + ' a ' + moneda.format(superior);
  grafico.setAttribute('aria-label', 'Gráfico de viviendas. Para ' + seleccion + ' pies cuadrados: ' +
    resultado.textContent + '. Intervalo de predicción: ' + intervalo.textContent);
  const width = grafico.clientWidth;
  const height = grafico.clientHeight;
  if (!width || !height) return;
  const escala = window.devicePixelRatio || 1;
  grafico.width = Math.round(width * escala);
  grafico.height = Math.round(height * escala);
  ctx.scale(escala, escala);

  const estilo = getComputedStyle(grafico);
  const color = nombre => estilo.getPropertyValue(nombre).trim();
  const borde = { izquierda: 58, derecha: width - 15, arriba: 26, abajo: height - 41 };
  const px = x => borde.izquierda + (x - 500) / 5000 * (borde.derecha - borde.izquierda);
  const py = y => borde.abajo - (y + 100000) / 900000 * (borde.abajo - borde.arriba);
  function linea(x1, y1, x2, y2, color, grosor = 1) {
    ctx.strokeStyle = color;
    ctx.lineWidth = grosor;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  ctx.font = '11px system-ui';
  ctx.fillStyle = color('--muted');
  ctx.fillText('Precio (USD)', 10, 15);
  ctx.textAlign = 'right';
  for (let y = -100000; y <= 800000; y += 150000) {
    linea(borde.izquierda, py(y), borde.derecha, py(y), color('--rejilla'));
    ctx.fillText(moneda.format(y / 1000) + ' mil', borde.izquierda - 6, py(y) + 4);
  }
  ctx.textAlign = 'center';
  for (let x = 1000; x <= 5000; x += 1000) {
    ctx.fillText(moneda.format(x), px(x), borde.abajo + 16);
  }
  ctx.fillText('Área habitable (pies²)', (borde.izquierda + borde.derecha) / 2, height - 8);

  if (banda.checked) {
    const muestras = Array.from({ length: 61 }, (_, i) => minimo + i * (maximo - minimo) / 60);
    ctx.beginPath();
    ctx.moveTo(px(minimo), py(estimar(minimo)[2]));
    for (const x of muestras) ctx.lineTo(px(x), py(estimar(x)[2]));
    for (const x of muestras.reverse()) ctx.lineTo(px(x), py(estimar(x)[1]));
    ctx.closePath();
    ctx.fillStyle = color('--banda');
    ctx.fill();
  }
  ctx.fillStyle = color('--puntos');
  for (const [x, y] of modelo.points) {
    ctx.beginPath();
    ctx.arc(px(x), py(y), 2, 0, Math.PI * 2);
    ctx.fill();
  }
  linea(px(minimo), py(estimar(minimo)[0]), px(maximo), py(estimar(maximo)[0]), color('--recta'), 2);
  const marcador = px(seleccion);
  ctx.setLineDash([4, 4]);
  linea(marcador, borde.arriba, marcador, borde.abajo, color('--guia'));
  ctx.setLineDash([]);
  if (banda.checked) {
    linea(marcador, py(inferior), marcador, py(superior), color('--marca'), 2);
    for (const extremo of [inferior, superior]) {
      linea(marcador - 5, py(extremo), marcador + 5, py(extremo), color('--marca'), 2);
    }
  }
  ctx.beginPath();
  ctx.arc(marcador, py(precio), 6, 0, Math.PI * 2);
  ctx.fillStyle = color('--marca');
  ctx.fill();
  ctx.strokeStyle = color('--white');
  ctx.stroke();
}

document.querySelector('#calculadora').addEventListener('submit', event => event.preventDefault());
area.addEventListener('input', () => {
  if (!area.validity.valid) {
    metros.textContent = '— m²';
    return;
  }
  seleccion = area.valueAsNumber;
  deslizador.value = seleccion;
  dibujar();
});
deslizador.addEventListener('input', () => {
  seleccion = deslizador.valueAsNumber;
  area.value = seleccion;
  dibujar();
});
banda.addEventListener('change', dibujar);
window.addEventListener('cambio-tema', dibujar);
new ResizeObserver(dibujar).observe(grafico);
dibujar();
