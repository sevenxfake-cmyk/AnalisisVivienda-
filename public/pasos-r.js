function agregarTexto(contenedor, etiqueta, contenido) {
  const nodo = document.createElement(etiqueta);
  nodo.textContent = contenido;
  contenedor.append(nodo);
  return nodo;
}

for (const guia of document.querySelectorAll('.guia-r')) {
  const pasos = guia.querySelectorAll('.paso');
  pasos.forEach((paso, indice) => {
    const datos = salidasR[guia.id][indice];
    const resultado = document.createElement('div');
    resultado.className = 'resultado-paso';
    resultado.id = guia.id + '-salida-' + (indice + 1);
    resultado.hidden = true;
    agregarTexto(resultado, 'h5', 'Resultado del paso ' + (indice + 1));
    if (datos.consola) {
      agregarTexto(resultado, 'pre', datos.consola);
    } else {
      // En el script de comparación estos pasos preparan datos y definen una función.
      const explicacion = indice === 1
        ? 'R preparó las siete predictoras y asignó las filas de entrenamiento a diez pliegues. Las comprobaciones se completaron sin errores.'
        : 'R definió la función comparar(). El siguiente paso la llama una vez por predictora y muestra las siete filas.';
      agregarTexto(resultado, 'p', 'Sin texto en consola. ' + explicacion);
    }
    if (datos.archivos.length) {
      agregarTexto(resultado, 'p', 'Archivos generados en resultados/');
      const lista = document.createElement('ul');
      for (const archivo of datos.archivos) agregarTexto(lista, 'li', archivo);
      resultado.append(lista);
    }
    const figura = paso.querySelector('.figures, figure');
    if (figura) resultado.append(figura);
    if (guia.id === 'guia-comparacion' && indice === pasos.length - 1) {
      resultado.append(guia.querySelector('figure').cloneNode(true));
    }
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.textContent = '▶ Ejecutar paso ' + (indice + 1);
    boton.setAttribute('aria-controls', resultado.id);
    boton.setAttribute('aria-expanded', 'false');
    boton.addEventListener('click', () => {
      resultado.hidden = !resultado.hidden;
      boton.setAttribute('aria-expanded', String(!resultado.hidden));
      boton.textContent = resultado.hidden ? '▶ Ejecutar paso ' + (indice + 1) : 'Ocultar resultado';
    });
    paso.append(boton, resultado);
  });
}
