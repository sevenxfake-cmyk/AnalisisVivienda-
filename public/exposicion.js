const modo = document.querySelector('#abrir-exposicion');
const panel = document.querySelector('#panel-exposicion');
const pestanas = panel.querySelector('.ex-tabs');
const anterior = document.querySelector('#anterior');
const siguiente = document.querySelector('#siguiente');
const avance = document.querySelector('#avance');
const guion = document.querySelector('#guion');
const fases = [...document.querySelectorAll('.report > section')];
const simulador = document.querySelector('#simulador');
const lugarOriginal = document.createComment('Ubicación del simulador en la vista completa');
simulador.before(lugarOriginal);
const titulos = ['Problema', 'Datos', 'División', 'Exploración', 'Preparación',
  'Modelo', 'Inferencia', 'Evaluación', 'Supuestos', 'Conclusiones'];
const notas = [
  'Queremos saber cuánto cambia el precio al aumentar el área habitable. Antes de ver los datos consideramos dos medidas: el espacio interior y el tamaño del lote. Una inmobiliaria puede usar el resultado como referencia para una tasación.',
  'Trabajamos con 1 728 viviendas de Saratoga de 2006. Cargamos el CSV en R y revisamos las primeras filas, los tipos de datos y sus resúmenes. Señala en el cuadro el precio y las dos áreas, cada una con su unidad.',
  'De las 1 728 viviendas, usamos 1 382 para entrenar y guardamos 346 para probar. Si midiéramos el error con las casas que el modelo ya vio, podríamos pensar que acierta más de lo que realmente acierta con casas nuevas.',
  'Empieza por el histograma: la cola se extiende hacia precios altos. Luego compara las dos nubes: el área habitable sube junto con el precio de forma más clara. Sus correlaciones son 0,727 para el área habitable y 0,141 para el lote.',
  'Encontramos cero faltantes y siete filas duplicadas. Conservamos los duplicados y los extremos porque no podemos afirmar que sean errores. Usamos solo precio y área habitable y aplicamos la misma preparación a los dos conjuntos.',
  'Muestra la recta: cada pie cuadrado adicional se asocia con cerca de USD 115 más. Señala que el intercepto corresponde a cero pies cuadrados, fuera del rango. Abre el resumen de R si preguntan cómo comprobamos los coeficientes.',
  'La pregunta es si la pendiente podría ser cero. Con la prueba clásica, el intervalo de USD 109,53 a 121,04 por pie cuadrado queda por encima de cero. En la fase nueve explicamos por qué conviene interpretar esa precisión con cautela.',
  'Explica que 52,84 % es la variación explicada en entrenamiento y que USD 50 551 es el error absoluto promedio en prueba. En el gráfico interactivo, cambia 1 500 por 2 500 pies cuadrados y muestra cómo se mueve la predicción. La recta sube USD 115,28 por cada pie cuadrado adicional. Activa la banda y prueba con 616 pies cuadrados. El límite inferior sale negativo porque el margen de error supera el precio estimado. Esto muestra cuánta incertidumbre hay al estimar una vivienda individual.',
  'Señala el embudo en los residuos y las desviaciones en los extremos del gráfico Q-Q. Explica que hay dudas sobre la linealidad en los extremos y la independencia entre viviendas cercanas. Esto limita la confianza en la inferencia clásica.',
  'Cierra con la respuesta para la inmobiliaria: unos USD 115 más por pie cuadrado como referencia inicial. Recuerda que los datos son de un condado y de 2006. Una siguiente etapa incorporaría ubicación y estado con datos recientes.'
];
let activa = false;
let indice = 0;

function mostrar(fase) {
  indice = fase;
  fases.forEach((seccion, i) => { seccion.hidden = activa && i !== indice; });
  [...pestanas.children].forEach((boton, i) => {
    if (i === indice) boton.setAttribute('aria-current', 'step');
    else boton.removeAttribute('aria-current');
  });
  anterior.disabled = indice === 0;
  siguiente.disabled = indice === fases.length - 1;
  avance.textContent = 'Fase ' + (indice + 1) + ' de ' + fases.length;
  guion.textContent = notas[indice];
  if (activa) {
    fases[7].append(simulador);
    fases[indice].querySelector('h2').focus({ preventScroll: true });
    panel.scrollIntoView({ block: 'start' });
  }
}

fases.forEach((fase, i) => {
  fase.querySelector('h2').tabIndex = -1;
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.textContent = (i + 1) + ' · ' + titulos[i];
  boton.addEventListener('click', () => mostrar(i));
  pestanas.append(boton);
});
modo.addEventListener('click', () => {
  activa = !activa;
  document.body.classList.toggle('exponiendo', activa);
  modo.textContent = activa ? 'Ver informe completo' : 'Modo exposición';
  panel.hidden = !activa;
  if (!activa) lugarOriginal.after(simulador);
  mostrar(indice);
  if (!activa) modo.focus();
});
anterior.addEventListener('click', () => mostrar(indice - 1));
siguiente.addEventListener('click', () => mostrar(indice + 1));
document.addEventListener('keydown', event => {
  if (!activa || vistaGrafico.open || event.target.closest('input, button, summary, a') ||
      event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'ArrowLeft' && indice > 0) mostrar(indice - 1);
  if (event.key === 'ArrowRight' && indice < fases.length - 1) mostrar(indice + 1);
});

const vistaGrafico = document.querySelector('#vista-grafico');
const ampliarGrafico = document.querySelector('#ampliar-grafico');

// Mover el simulador conserva sus controles, eventos y valores al ampliar y volver.
const espacioSimulador = document.createElement('div');
ampliarGrafico.addEventListener('click', () => {
  if (!activa || indice !== 7 || vistaGrafico.open) return;
  espacioSimulador.style.height = simulador.offsetHeight + 'px';
  simulador.replaceWith(espacioSimulador);
  vistaGrafico.append(simulador);
  vistaGrafico.showModal();
});
async function cerrarSimulador() {
  if (!vistaGrafico.open || vistaGrafico.classList.contains('cerrando')) return;
  vistaGrafico.classList.add('cerrando');
  const salida = vistaGrafico.getAnimations().find(efecto => efecto.animationName === 'recoger-simulador');
  if (salida) await Promise.allSettled([salida.finished]);
  vistaGrafico.close();
}

function solicitarCierre(event) {
  event.preventDefault();
  cerrarSimulador();
}

vistaGrafico.querySelector('form[method="dialog"]').addEventListener('submit', solicitarCierre);
vistaGrafico.addEventListener('cancel', solicitarCierre);
vistaGrafico.addEventListener('close', () => {
  vistaGrafico.classList.remove('cerrando');
  espacioSimulador.replaceWith(simulador);
  ampliarGrafico.focus({ preventScroll: true });
});
vistaGrafico.addEventListener('click', event => {
  if (event.target !== vistaGrafico) return;
  const caja = vistaGrafico.getBoundingClientRect();
  if (event.clientX < caja.left || event.clientX > caja.right ||
      event.clientY < caja.top || event.clientY > caja.bottom) cerrarSimulador();
});
