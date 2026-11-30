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
dir.create("resultados", showWarnings = FALSE)

# Comparación complementaria: una regresión simple por cada predictora.
# La evaluación en prueba es descriptiva. El modelo principal ya está elegido.
etiquetas <- c(livingArea = "Área habitable", lotSize = "Tamaño del terreno",
               age = "Antigüedad", landValue = "Valor del terreno",
               bedrooms = "Número de dormitorios", bathrooms = "Número de baños",
               rooms = "Total de ambientes")
columnas <- c("price", names(etiquetas))
train_comp <- datos[indices, columnas]
test_comp <- datos[-indices, columnas]
# Comparar todos los modelos sobre las mismas viviendas. MAPE requiere precios positivos.
stopifnot(all(complete.cases(train_comp)), all(complete.cases(test_comp)),
          all(train_comp$price > 0), all(test_comp$price > 0))
# El orden de entrenamiento ya es aleatorio (semilla 501).
pliegue <- rep(1:10, length.out = nrow(train_comp))
comparar <- function(variable) {
  formula <- reformulate(variable, response = "price")
  ajuste <- lm(formula, data = train_comp)
  error <- test_comp$price - predict(ajuste, newdata = test_comp)
  pred_cv <- numeric(nrow(train_comp))
  for (k in 1:10) {
    validar <- pliegue == k
    ajuste_cv <- lm(formula, data = train_comp[!validar, ])
    pred_cv[validar] <- predict(ajuste_cv, newdata = train_comp[validar, ])
  }
  data.frame(
    Variable = variable, Predictora = unname(etiquetas[variable]),
    MAPE_prueba_pct = 100 * mean(abs(error) / test_comp$price),
    MAE_prueba_USD = mean(abs(error)),
    RMSE_prueba_USD = sqrt(mean(error^2)),
    MAPE_validacion_cruzada_pct = 100 * mean(abs(train_comp$price - pred_cv) / train_comp$price)
  )
}
comparacion <- do.call(rbind, lapply(names(etiquetas), comparar))
comparacion <- comparacion[order(comparacion$MAPE_prueba_pct), ]
cat("\nErrores por predictora: 10 pliegues en entrenamiento y evaluación en prueba.\n")
cat("MAPE = error porcentual absoluto medio (% del precio real de cada vivienda).\n")
cat("MAE = error absoluto medio (USD). RMSE = raíz del error cuadrático medio (USD).\n")
tabla_consola <- comparacion
numeros <- vapply(tabla_consola, is.numeric, logical(1))
tabla_consola[numeros] <- lapply(tabla_consola[numeros], round, digits = 2)
print(tabla_consola, row.names = FALSE)
write.csv(comparacion, "resultados/comparacion_predictoras.csv", row.names = FALSE)


# Gráfico de comparación: menor MAPE indica menor error porcentual medio.
svg("resultados/errores_predictoras.svg", width = 9, height = 5)
par(mar = c(4.5, 11, 1, 2))
orden <- rev(seq_len(nrow(comparacion)))
barplot(comparacion$MAPE_prueba_pct[orden], names.arg = comparacion$Predictora[orden],
        horiz = TRUE, las = 1, col = "#2458A6", border = NA,
        xlab = "Error porcentual absoluto medio en prueba (%)")
dev.off()
