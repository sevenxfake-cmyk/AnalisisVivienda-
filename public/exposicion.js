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
  'Encontramos cero faltantes y siete filas duplicadas. Conservamos los duplicados y los extremos porque no podemos afirmar que sean errores. Usamos solo precio y área habitable y aplicamos el logaritmo al precio. Todos los precios son positivos.',
  'Muestra la recta en escala logarítmica. Cada pie cuadrado se asocia con un aumento relativo de aproximadamente 0,0514 %. Al convertir la recta a dólares con exp(), se ve como una curva.',
  'El intervalo de confianza de la pendiente excluye el cero. Equivale a un aumento de 0,0486 % a 0,0543 % por pie cuadrado. Este intervalo describe el efecto del área.',
  'Si te preguntan si sigue siendo una regresión lineal simple, responde: «Sí. Usamos una sola variable predictora, el área habitable, y ajustamos una recta al logaritmo del precio. Al volver a dólares con exp(), esa recta se ve como una curva». Cambia de 616 a 2 500 pies². Explica que aplicamos exp() al precio típico estimado y a ambos límites. La exponencial siempre es positiva. El intervalo para una vivienda es distinto del intervalo de confianza de la pendiente. En prueba el MAE fue USD 47 728 y la cobertura fue 94,8 %.',
  'Muestra los residuos en escala logarítmica y señala cómo los extremos se apartan de la línea del gráfico Q-Q. La transformación respeta los precios positivos y aún quedan dudas sobre los supuestos de inferencia.',
  'Cierra con el aumento relativo por pie cuadrado y el error en viviendas nuevas. El modelo sirve como referencia inicial. La propuesta es añadir ubicación y estado con datos recientes.'];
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
  if (!activa || event.target.closest('input, button, summary, a') ||
      event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'ArrowLeft' && indice > 0) mostrar(indice - 1);
  if (event.key === 'ArrowRight' && indice < fases.length - 1) mostrar(indice + 1);
});
