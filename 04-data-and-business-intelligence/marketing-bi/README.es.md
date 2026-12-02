# Marketing BI — analítica de medios de pago y orgánicos

[English](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Portfolio](../../README.md)

## Resumen

Caso profesional anonimizado sobre la organización de datos diarios de medios de pago y orgánicos para informes de negocio. Se revisaron las dos bases originales de hojas de cálculo en modo de solo lectura: sus metadatos y cabeceras seleccionadas confirman hechos diarios, dimensiones de campañas y perfiles, objetivos, indicadores y registros de ejecución. No se copiaron filas de producción.

## Problema de negocio

El negocio necesitaba indicadores comparables, granularidad coherente, visibilidad de objetivos y una forma controlada de diagnosticar cargas incompletas o fallidas. Las métricas de pago y orgánicas tienen significados distintos y no deben combinarse indiscriminadamente.

## Mi papel

Mi contribución abarca integración, automatización, modelado de datos, informes y validación operativa con ingeniería asistida por IA. La descripción definitiva de las responsabilidades individuales queda sujeta a la revisión del propietario.

## Solución y arquitectura

El contexto del proyecto describe la ingesta diaria mediante n8n desde las APIs de Meta Ads e Instagram/Facebook orgánico, bases de informes en Google Sheets, apoyo de Supabase e informes en Looker Studio. Esta revisión verificó directamente solo las estructuras de las hojas; no se inspeccionaron de forma independiente las ejecuciones, la configuración de base de datos ni el panel en vivo.

## Calidad de datos y decisiones

El esquema revisado contiene claves diarias, estados de ejecución, recuentos de registros rechazados e indicadores de objetivo y resultado. La demo independiente ilustra deduplicación, rechazo de filas inválidas, bloqueo ante claves contradictorias, ratios ponderados y objetivos ausentes o iguales a cero. No se afirma que estas reglas sean la implementación original.

## Resultado verificado

El resultado verificado es un par de bases estructuradas con hechos, dimensiones y registros de medios de pago y orgánicos. No se afirman cifras de clientes, mejoras de rendimiento, porcentajes de completitud ni garantías de servicio.

## Demostración independiente

La nueva demo de navegador utiliza campañas y perfiles ficticios. Abra demo/index.html localmente tras descargar el directorio demo; no necesita credenciales, red ni acceso a APIs. Es independiente del flujo productivo. Se ejecutaron comprobaciones de lógica en un entorno JavaScript aislado; quedan pendientes la prueba visual en navegador y la ejecución de Node CLI.

## Estado, seguridad y limitaciones

No se accedió a n8n, Supabase ni Looker Studio en vivo. No se incluyeron cambios de producción, exportaciones, capturas o registros reales. Caso pendiente de revisión del propietario y de la autorización final de privacidad y publicación.

[Architecture](architecture.md) · [Data contract](data-contract.md) · [Demo and tests](demo/README.md)
