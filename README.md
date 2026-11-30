# Grupo A · Viviendas en Saratoga

[Ver el proyecto en Vercel](https://grupo-a-viviendas.vercel.app)

Trabajo final del Bloque 501. Regresión lineal simple de precio sobre área habitable, estimada con `lm()` en R. Datos de 1 728 viviendas de Saratoga, Nueva York (2006).

## Reproducir el análisis

Abre `analisis.R` en RStudio, con el CSV en la misma carpeta. Si usas el ajuste automático del directorio, instala `rstudioapi` una vez. Ejecuta el script completo con **Source**. Como alternativa, ejecuta `Rscript analisis.R` desde la carpeta del proyecto. El script genera gráficos, métricas y el resumen del modelo en `resultados/`.

## Entregables

- [Informe PDF](Informe_Grupo_A.pdf)
- [Script de R](analisis.R)
- [Datos CSV](A_viviendas.csv)

**Descarga complementaria:** [Comparación de errores de las siete predictoras (CSV)](https://grupo-a-viviendas.vercel.app/comparacion_predictoras.csv).

## Sitio

El directorio `public/` contiene la presentación estática, el simulador y copias de las descargas. Se puede abrir `public/index.html` directamente. La configuración de Vercel publica esa carpeta sin un paso de compilación. Para actualizar el modelo, actualiza también los coeficientes del simulador, los gráficos y las cifras de la presentación.
