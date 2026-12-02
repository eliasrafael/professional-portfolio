# BI de marketing y automatización de datos — de la API al indicador fiable

[English](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Portfolio](../../README.md)

**Caso profesional real anonimizado: integración, orquestación, validación y observabilidad.**

## Resumen

El proyecto surgió de la necesidad de supervisar medios de pago, contenido orgánico y adquisición digital sin conciliaciones manuales entre plataformas. El informe de agosto de 2026 documenta un ecosistema de datos de extremo a extremo. En diciembre de 2026, una revisión de solo lectura de las dos hojas de informes confirmó directamente la existencia de hechos diarios, dimensiones de campañas, cuentas y perfiles, objetivos, métricas, campos de agregación y registros de ejecución. No se copiaron filas de producción.

## Problema de negocio

Las fuentes fragmentadas y las distintas granularidades generaban riesgos de duplicidad y cálculos incorrectos. El objetivo era ofrecer indicadores comparables y distintos niveles de análisis, preservando el significado de cada métrica.

## Mi papel

Lideré el trabajo técnico desde los requisitos y el diseño de la solución hasta la integración, implementación, pruebas, investigación de incidentes, validación con el usuario y mejoras operativas recurrentes. La IA apoyó el análisis, la implementación, la revisión y la documentación; las decisiones, la validación numérica y la responsabilidad de la entrega siguieron siendo humanas. Esta descripción se basa en el informe de agosto y fue aprobada por el propietario del portafolio.

## Solución y arquitectura

La arquitectura histórica separaba la recopilación, orquestación, transformación, persistencia y consumo. Las fuentes incluían Meta Marketing API, datos orgánicos, Google Ads y GA4; n8n organizaba workflows, configuración global, ventanas de carga configurables y rutinas diarias; el tratamiento incluía normalización, reglas de negocio, deduplicación y consolidación; Google Sheets servía a los informes operativos y Supabase a la persistencia de mayor volumen; Looker Studio ofrecía vistas ejecutivas y analíticas. Es el alcance documentado en agosto de 2026, no una afirmación de que todas las fuentes sigan activas. La revisión actual solo inspeccionó directamente las estructuras de las hojas de pago y orgánicas.

Separar procesamiento, almacenamiento y visualización facilitó aislar fallos, reprocesar datos y evolucionar capas individuales sin reconstruir todo el ecosistema.

[Architecture](architecture.md)

## Proyecto real — evidencias visuales históricas

El informe de agosto de 2026 describe 30 workflows publicados en aquel momento. Una captura histórica muestra ejemplos de workflows modulares; el informe original también muestra cinco vistas analíticas. Son capturas históricas auténticas con nombres, logotipos y etiquetas identificativas ocultados o sustituidos por etiquetas genéricas cuando corresponde. Conservan cifras financieras y de rendimiento históricas y gráficos reales, no sintéticos. El propietario aprobó esta versión para revisión privada; la autorización para divulgar públicamente esas cifras comerciales aún no está verificada. El número de workflows es histórico, no un inventario actual. Las capturas están en portugués y los pies se han traducido.

![Orquestación modular de workflows](screenshots/01-workflow-orchestration.png)

*Módulos de recopilación independientes y estado de publicación.*

| Meta Ads — visión ejecutiva | Orgánico — visión ejecutiva |
|---|---|
| ![Meta Ads — visión ejecutiva](screenshots/02-paid-executive.png) | ![Orgánico — visión ejecutiva](screenshots/03-organic-executive.png) |
| Entrega, tráfico, conversión, eficiencia, inversión y análisis temporales y por área. | Seguidores, alcance, impresiones, interacción, formatos y evolución diaria y mensual. |

- **Insights y oportunidades:** Destaca escala, eficiencia y oportunidades de optimización.
- **Público y distribución:** Compara conversión por edad, género, ubicación, emplazamiento y dispositivo.
- **Contenidos y publicaciones:** Relaciona volumen de publicaciones, alcance, interacción, categorías y formatos.

[Abrir la galería completa de seis capturas históricas](screenshots/README.es.md)

## Ingeniería en la práctica — cuando algo falló

- **Límites y volumen:** Respuestas HTTP 429, cargas extensas y límites de celdas exigieron ventanas más cortas, reducción de carga y separación de destinos.
- **Autenticación:** Los tokens caducados interrumpieron la recopilación; el diagnóstico se centró en el punto de fallo y la validación de credenciales.
- **Reprocesamiento:** Las ejecuciones interrumpidas se retomaron por etapas, conservando el trabajo válido y evitando duplicidades.
- **Consistencia:** Las métricas se contrastaron con las plataformas de origen; las sumas, los últimos valores y los cálculos recibieron un tratamiento explícito.

## Calidad de datos

El esquema actual confirma claves diarias, estados de ejecución, recuentos de registros rechazados e indicadores de objetivo y resultado. La demo sin conexión ilustra deduplicación, rechazo de registros inválidos, bloqueo ante claves contradictorias, ratios ponderados y objetivos ausentes o iguales a cero. Son ejemplos independientes, no copias de los workflows de producción.

[Data contract](data-contract.md)

## Resultado documentado

El informe histórico registra recopilaciones recurrentes e históricas, reglas de negocio documentadas, informes ejecutivos y analíticos y validación entre fuente, base consolidada y visualización final. La revisión de diciembre confirma que las estructuras de informes siguen existiendo; no se verificaron de forma independiente el número actual de workflows, la activación de fuentes, la disponibilidad del panel ni la exactitud de los datos. La galería conserva cifras históricas del informe aportado, no revalidadas de forma independiente; no se afirman mejoras de negocio no medidas.

## Demostración independiente

Una demo independiente y sin conexión en HTML/CSS/JavaScript utiliza campañas y perfiles completamente ficticios. Abra demo/index.html localmente tras descargar el directorio demo. No requiere credenciales, red ni APIs. Once comprobaciones de lógica se superaron en un entorno JavaScript aislado; quedan pendientes la prueba visual e interactiva en navegador y la ejecución de Node CLI.

[Demo and tests](demo/README.md)

## Estado, seguridad y limitaciones

No se accedió a n8n, Supabase ni Looker Studio en vivo en esta revisión. Se excluyen el PDF original, las capturas sin censurar, los nombres de clientes, identificadores, exportaciones de datos y workflows de producción. El propietario aprobó la integración privada el 2 de diciembre de 2026. BLOQUEO DE PUBLICACIÓN: verificar la autorización de las cifras comerciales históricas y el riesgo residual de reidentificación. Si no se acredita la autorización, sustituir las cifras por visualizaciones sintéticas y eliminar el material restringido de todo el historial Git públicamente accesible antes de publicar.
