// Salidas de R 4.5.0 al ejecutar los bloques en orden con A_viviendas.csv.
const salidasR = {
  "guia-comparacion": [
    {
      "consola": "[1] 1728    8\n   price livingArea lotSize age landValue bedrooms bathrooms rooms\n1 132500        906    0.09  42     50000        2       1.0     5\n2 181115       1953    0.92   0     22300        3       2.5     6\n3 109000       1944    0.19 133      7300        4       1.0     8\n4 155000       1944    0.41  13     18700        3       1.5     5\n5  86060        840    0.11   0     15000        2       1.0     3\n6 120000       1152    0.68  31     14000        4       1.0     8\n'data.frame':\t1728 obs. of  8 variables:\n $ price     : int  132500 181115 109000 155000 86060 120000 153000 170000 90000 122900 ...\n $ livingArea: int  906 1953 1944 1944 840 1152 2752 1662 1632 1416 ...\n $ lotSize   : num  0.09 0.92 0.19 0.41 0.11 0.68 0.4 1.21 0.83 1.94 ...\n $ age       : int  42 0 133 13 0 31 33 23 36 4 ...\n $ landValue : int  50000 22300 7300 18700 15000 14000 23300 14600 22200 21200 ...\n $ bedrooms  : int  2 3 4 3 2 4 4 4 3 3 ...\n $ bathrooms : num  1 2.5 1 1.5 1 1 1.5 1.5 1.5 1.5 ...\n $ rooms     : int  5 6 8 5 3 8 8 9 8 6 ...\n     price          livingArea      lotSize             age           landValue     \n Min.   :  5000   Min.   : 616   Min.   : 0.0000   Min.   :  0.00   Min.   :   200  \n 1st Qu.:145000   1st Qu.:1300   1st Qu.: 0.1700   1st Qu.: 13.00   1st Qu.: 15100  \n Median :189900   Median :1634   Median : 0.3700   Median : 19.00   Median : 25000  \n Mean   :211967   Mean   :1755   Mean   : 0.5002   Mean   : 27.92   Mean   : 34557  \n 3rd Qu.:259000   3rd Qu.:2138   3rd Qu.: 0.5400   3rd Qu.: 34.00   3rd Qu.: 40200  \n Max.   :775000   Max.   :5228   Max.   :12.2000   Max.   :225.00   Max.   :412600  \n    bedrooms       bathrooms       rooms       \n Min.   :1.000   Min.   :0.0   Min.   : 2.000  \n 1st Qu.:3.000   1st Qu.:1.5   1st Qu.: 5.000  \n Median :3.000   Median :2.0   Median : 7.000  \n Mean   :3.155   Mean   :1.9   Mean   : 7.042  \n 3rd Qu.:4.000   3rd Qu.:2.5   3rd Qu.: 8.250  \n Max.   :7.000   Max.   :4.5   Max.   :12.000",
      "archivos": []
    },
    {
      "consola": "",
      "archivos": []
    },
    {
      "consola": "",
      "archivos": []
    },
    {
      "consola": "Errores por predictora: 10 pliegues en entrenamiento y evaluación en prueba.\nMAPE = error porcentual absoluto medio (% del precio real de cada vivienda).\nMAE = error absoluto medio (USD). RMSE = raíz del error cuadrático medio (USD).\n   Variable            Predictora MAPE_prueba_pct MAE_prueba_USD RMSE_prueba_USD\n livingArea        Área habitable           27.58       50551.09        76001.25\n  bathrooms       Número de baños           30.38       57816.59        82922.64\n  landValue     Valor del terreno           31.10       55589.09        81045.26\n      rooms    Total de ambientes           33.64       60328.73        86281.98\n   bedrooms Número de dormitorios           35.94       65893.47        93989.87\n        age            Antigüedad           40.22       72066.73        99417.90\n    lotSize    Tamaño del terreno           40.51       71068.01        98158.92\n MAPE_validacion_cruzada_pct\n                       29.11\n                       35.58\n                       37.85\n                       38.08\n                       39.31\n                       45.69\n                       46.30",
      "archivos": [
        "comparacion_predictoras.csv",
        "errores_predictoras.svg"
      ]
    }
  ],
  "guia-modelo": [
    {
      "consola": "[1] 1728    8\n   price livingArea lotSize age landValue bedrooms bathrooms rooms\n1 132500        906    0.09  42     50000        2       1.0     5\n2 181115       1953    0.92   0     22300        3       2.5     6\n3 109000       1944    0.19 133      7300        4       1.0     8\n4 155000       1944    0.41  13     18700        3       1.5     5\n5  86060        840    0.11   0     15000        2       1.0     3\n6 120000       1152    0.68  31     14000        4       1.0     8\n'data.frame':\t1728 obs. of  8 variables:\n $ price     : int  132500 181115 109000 155000 86060 120000 153000 170000 90000 122900 ...\n $ livingArea: int  906 1953 1944 1944 840 1152 2752 1662 1632 1416 ...\n $ lotSize   : num  0.09 0.92 0.19 0.41 0.11 0.68 0.4 1.21 0.83 1.94 ...\n $ age       : int  42 0 133 13 0 31 33 23 36 4 ...\n $ landValue : int  50000 22300 7300 18700 15000 14000 23300 14600 22200 21200 ...\n $ bedrooms  : int  2 3 4 3 2 4 4 4 3 3 ...\n $ bathrooms : num  1 2.5 1 1.5 1 1 1.5 1.5 1.5 1.5 ...\n $ rooms     : int  5 6 8 5 3 8 8 9 8 6 ...\n     price          livingArea      lotSize             age           landValue     \n Min.   :  5000   Min.   : 616   Min.   : 0.0000   Min.   :  0.00   Min.   :   200  \n 1st Qu.:145000   1st Qu.:1300   1st Qu.: 0.1700   1st Qu.: 13.00   1st Qu.: 15100  \n Median :189900   Median :1634   Median : 0.3700   Median : 19.00   Median : 25000  \n Mean   :211967   Mean   :1755   Mean   : 0.5002   Mean   : 27.92   Mean   : 34557  \n 3rd Qu.:259000   3rd Qu.:2138   3rd Qu.: 0.5400   3rd Qu.: 34.00   3rd Qu.: 40200  \n Max.   :775000   Max.   :5228   Max.   :12.2000   Max.   :225.00   Max.   :412600  \n    bedrooms       bathrooms       rooms       \n Min.   :1.000   Min.   :0.0   Min.   : 2.000  \n 1st Qu.:3.000   1st Qu.:1.5   1st Qu.: 5.000  \n Median :3.000   Median :2.0   Median : 7.000  \n Mean   :3.155   Mean   :1.9   Mean   : 7.042  \n 3rd Qu.:4.000   3rd Qu.:2.5   3rd Qu.: 8.250  \n Max.   :7.000   Max.   :4.5   Max.   :12.000",
      "archivos": []
    },
    {
      "consola": "entrenamiento        prueba \n         1382           346",
      "archivos": []
    },
    {
      "consola": "price livingArea lotSize     age landValue bedrooms bathrooms   rooms\nprice       1.0000     0.7269  0.1406 -0.1993    0.5783   0.4119    0.6058  0.5362\nlivingArea  0.7269     1.0000  0.1474 -0.1822    0.4229   0.6486    0.7249  0.7281\nlotSize     0.1406     0.1474  1.0000 -0.0054    0.0467   0.1208    0.0710  0.1243\nage        -0.1993    -0.1822 -0.0054  1.0000   -0.0217   0.0106   -0.3594 -0.0969\nlandValue   0.5783     0.4229  0.0467 -0.0217    1.0000   0.1976    0.2973  0.2931\nbedrooms    0.4119     0.6486  0.1208  0.0106    0.1976   1.0000    0.4575  0.6656\nbathrooms   0.6058     0.7249  0.0710 -0.3594    0.2973   0.4575    1.0000  0.5206\nrooms       0.5362     0.7281  0.1243 -0.0969    0.2931   0.6656    0.5206  1.0000\n     price livingArea    lotSize        age  landValue   bedrooms  bathrooms      rooms \n         0          0          0          0          0          0          0          0",
      "archivos": [
        "area.svg",
        "histograma.svg",
        "lote.svg"
      ]
    },
    {
      "consola": "price livingArea    lotSize        age  landValue   bedrooms  bathrooms      rooms \n         0          0          0          0          0          0          0          0 \n[1] 7\nentrenamiento        prueba \n         1382           346",
      "archivos": []
    },
    {
      "consola": "Call:\nlm(formula = price ~ livingArea, data = entrenamiento)\n\nResiduals:\n    Min      1Q  Median      3Q     Max \n-223762  -39673   -7151   28315  479414 \n\nCoefficients:\n             Estimate Std. Error t value Pr(>|t|)    \n(Intercept) 10603.993   5457.652   1.943   0.0522 .  \nlivingArea    115.284      2.932  39.322   <2e-16 ***\n---\nSignif. codes:  0 ‘***’ 0.001 ‘**’ 0.01 ‘*’ 0.05 ‘.’ 0.1 ‘ ’ 1\n\nResidual standard error: 67290 on 1380 degrees of freedom\nMultiple R-squared:  0.5284,\tAdjusted R-squared:  0.5281 \nF-statistic:  1546 on 1 and 1380 DF,  p-value: < 2.2e-16\n\n             Estimate  Std. Error   t value      Pr(>|t|)\n(Intercept) 10603.993 5457.651872  1.942959  5.222427e-02\nlivingArea    115.284    2.931799 39.321918 1.720322e-227\n              2.5 %   97.5 %\nlivingArea 109.5327 121.0352",
      "archivos": [
        "recta.svg"
      ]
    },
    {
      "consola": "MAPE_prueba_pct \n       27.57943 \n          R2          RSE          MAE         RMSE        media \n5.284007e-01 6.728984e+04 5.055109e+04 7.600125e+04 2.130627e+05 \n  livingArea precio_estimado\n1       1500        183529.9\n2       2500        298813.9",
      "archivos": []
    },
    {
      "consola": "Shapiro-Wilk normality test\n\ndata:  res\nW = 0.90513, p-value < 2.2e-16",
      "archivos": [
        "correlaciones.csv",
        "entrenamiento.csv",
        "metricas.csv",
        "qq.svg",
        "residuos.svg",
        "summary_lm.txt"
      ]
    }
  ]
};
