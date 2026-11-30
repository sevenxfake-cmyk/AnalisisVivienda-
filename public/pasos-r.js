const notasParaExponer = {
  "guia-modelo": [
    "Leímos 1 728 filas y 8 columnas. La primera fila describe una casa de 906 pies cuadrados cuyo precio registrado fue de 132 500 dólares.",
    "Usamos 1 382 casas para calcular la recta y reservamos otras 346 para comprobar qué tan bien predice precios nuevos.",
    "El precio tiene una correlación de 0,73 con el área habitable y de 0,14 con el tamaño del terreno. Entre esas dos medidas, el área interior muestra una relación más clara con el precio.",
    "Los ceros indican que todas las columnas tienen datos completos. Encontramos siete filas repetidas y las conservamos porque podrían corresponder a casas distintas.",
    "El 115,28 junto a livingArea es la pendiente: por cada pie cuadrado adicional, la recta estima unos 115 dólares más. El área explica el 52,84 % de la variación del precio en entrenamiento.",
    "En las 346 casas de prueba, nos desviamos del precio real un 27,58 % en promedio. Medida en dólares, la diferencia absoluta promedio fue de 50 551 dólares.",
    "Los residuos son las diferencias entre el precio real y el estimado. La nube se abre hacia la derecha: en las viviendas con precios estimados más altos, los errores son más dispersos."
  ],
  "guia-comparacion": [
    "Partimos del mismo CSV y reservamos las mismas 346 viviendas de prueba. Así todas las variables se comparan con los precios de las mismas casas.",
    "Preparamos siete características para probarlas de una en una. Dividimos el entrenamiento en diez grupos para comprobar si el resultado se mantiene al cambiar las casas usadas para validar.",
    "Aquí dejamos lista la función de comparación. Cuando la llamemos, ajustará una recta con una sola característica y calculará cuánto se desvía del precio real.",
    "La barra más corta es la del área habitable, con 27,58 % de error promedio. Le sigue el número de baños, con 30,38 %. Entre las siete opciones, el área también obtuvo el menor error en dólares."
  ]
};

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
    const comentario = document.createElement('p');
    agregarTexto(comentario, 'strong', 'Para explicar en clase: ');
    comentario.append(notasParaExponer[guia.id][indice]);
    resultado.append(comentario);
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
