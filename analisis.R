# Grupo A | Regresión lineal simple de precios de vivienda
# install.packages("rstudioapi")  # Solo una vez si se usa RStudio.
if (interactive() && requireNamespace("rstudioapi", quietly = TRUE) &&
    rstudioapi::isAvailable()) {
  if (nzchar(rstudioapi::getActiveDocumentContext()$path)) {
    setwd(dirname(rstudioapi::getActiveDocumentContext()$path))
  }
}

# Fases 1–2: precio (USD) frente a área habitable (pie²) o tamaño del lote (acres).
datos <- read.csv("A_viviendas.csv")
print(dim(datos))
print(head(datos))
str(datos)
print(summary(datos))

# Fase 3: reservar la prueba antes de explorar.
RNGkind("Mersenne-Twister", "Inversion", "Rejection")
set.seed(501)
indices <- sample(seq_len(nrow(datos)), size = floor(0.8 * nrow(datos)))
entrenamiento <- datos[indices, ]
prueba <- datos[-indices, ]
print(c(entrenamiento = nrow(entrenamiento), prueba = nrow(prueba)))

# Fase 4: explorar exclusivamente el entrenamiento.
dir.create("resultados", showWarnings = FALSE)
guardar <- function(nombre, dibujar) {
  svg(file.path("resultados", paste0(nombre, ".svg")), width = 7, height = 4)
  on.exit(dev.off())
  par(mar = c(4.3, 4.8, 1, 1), las = 1, bty = "l")
  dibujar()
}
puntos <- function(x, y, etiqueta, ylab = "Precio (USD)") {
  plot(x, y, xlab = etiqueta, ylab = ylab,
       pch = 16, cex = 0.65, col = "#087B7270")
}
guardar("histograma", function() {
  hist(entrenamiento$price, breaks = 25, col = "#087B72", border = "white",
       main = "", xlab = "Precio (USD)", ylab = "Frecuencia")
})
guardar("area", function() {
  puntos(entrenamiento$livingArea, entrenamiento$price, "Área habitable (pie²)")
})
guardar("lote", function() {
  puntos(entrenamiento$lotSize, entrenamiento$price, "Tamaño del terreno (acres)")
})
numericas <- entrenamiento[vapply(entrenamiento, is.numeric, logical(1))]
correlaciones <- cor(numericas, use = "complete.obs")
print(round(correlaciones, 4))
print(colSums(is.na(entrenamiento)))
# El área habitable muestra una asociación lineal más marcada que el lote.

# Fase 5: conservar extremos plausibles y duplicados. Filtrar solo X e Y.
print(colSums(is.na(datos)))
print(sum(duplicated(datos)))
preparar <- function(tabla) {
  seleccion <- tabla[c("price", "livingArea")]
  seleccion[complete.cases(seleccion), ]
}
entrenamiento <- preparar(entrenamiento)
prueba <- preparar(prueba)
print(c(entrenamiento = nrow(entrenamiento), prueba = nrow(prueba)))

# Fase 6: estimar la recta y verificar mínimos cuadrados a mano.
stopifnot(all(entrenamiento$price > 0), all(prueba$price > 0))
modelo <- lm(log(price) ~ livingArea, data = entrenamiento)
resumen <- summary(modelo)
print(resumen)
x <- entrenamiento$livingArea
y <- log(entrenamiento$price)
pendiente <- sum((x - mean(x)) * (y - mean(y))) / sum((x - mean(x))^2)
intercepto <- mean(y) - pendiente * mean(x)
stopifnot(isTRUE(all.equal(unname(coef(modelo)), c(intercepto, pendiente))))
guardar("recta", function() {
  puntos(x, y, "Área habitable (pie²)", "ln(Precio en USD)")
  abline(modelo, col = "#B65E24", lwd = 3)
})

# Fase 7: errores estándar, prueba bilateral y confianza al 95 %.
print(coef(resumen))
ic <- confint(modelo, "livingArea")
print(ic)

# Fase 8: evaluación fuera de muestra y dos predicciones dentro del rango.
r2 <- resumen$r.squared
rse <- resumen$sigma
stopifnot(isTRUE(all.equal(r2, cor(x, y)^2)))
# exp() devuelve la mediana estimada si la mediana del error logarítmico es cero.
ajuste_usd <- exp(fitted(modelo))
rse_usd <- sqrt(sum((entrenamiento$price - ajuste_usd)^2) / df.residual(modelo))
errores <- prueba$price - exp(predict(modelo, newdata = prueba))
intervalos <- exp(predict(modelo, newdata = prueba, interval = "prediction"))
cobertura <- mean(prueba$price >= intervalos[, "lwr"] & prueba$price <= intervalos[, "upr"])
mae <- mean(abs(errores))
rmse <- sqrt(mean(errores^2))
nuevas <- data.frame(livingArea = c(1500, 2500))
stopifnot(all(nuevas$livingArea >= min(x) & nuevas$livingArea <= max(x)))
estimados <- exp(predict(modelo, newdata = nuevas))
print(c(R2 = r2, RSE = rse, MAE = mae, RMSE = rmse, media = mean(entrenamiento$price)))
print(data.frame(nuevas, precio_estimado = estimados))

# Fase 9: diagnóstico usando residuos de entrenamiento.
res <- residuals(modelo)
guardar("residuos", function() {
  puntos(fitted(modelo), res, "ln(Precio ajustado)", "Residuo en escala log")
  abline(h = 0, col = "#677481", lty = 2)
  lines(lowess(fitted(modelo), res), col = "#B65E24", lwd = 2)
})
guardar("qq", function() {
  qqnorm(res, main = "", xlab = "Cuantiles normales teóricos",
         ylab = "Residuos en escala log", pch = 16, cex = 0.65, col = "#087B7270")
  qqline(res, col = "#B65E24", lwd = 2)
})
normalidad <- shapiro.test(res)
print(normalidad)
# No se usa Durbin–Watson: el CSV no contiene un orden temporal documentado.

# Fase 10: salidas reproducibles para el informe y la presentación.
metricas <- c(n = nrow(datos), entrenamiento = nrow(entrenamiento),
  prueba = nrow(prueba), duplicados = sum(duplicated(datos)),
  faltantes = sum(is.na(datos)), intercepto = intercepto, pendiente = pendiente,
  se_intercepto = coef(resumen)[1, 2], se_pendiente = coef(resumen)[2, 2],
  t = coef(resumen)[2, 3], p = coef(resumen)[2, 4],
  ic_inf = ic[1], ic_sup = ic[2], r2 = r2, r_cor2 = cor(x, y)^2,
  rse = rse, rse_usd = rse_usd, cobertura = cobertura, mae = mae, rmse = rmse, media = mean(entrenamiento$price), mediana = median(entrenamiento$price),
  precio_min = min(entrenamiento$price), precio_max = max(entrenamiento$price), area_min = min(x), area_max = max(x),
  pred_1500 = unname(estimados[1]), pred_2500 = unname(estimados[2]),
  shapiro_w = unname(normalidad$statistic), shapiro_p = normalidad$p.value)
write.csv(as.data.frame(t(metricas)), "resultados/metricas.csv", row.names = FALSE)
write.csv(correlaciones, "resultados/correlaciones.csv")
writeLines(capture.output(resumen), "resultados/summary_lm.txt")
write.csv(entrenamiento, "resultados/entrenamiento.csv", row.names = FALSE)
