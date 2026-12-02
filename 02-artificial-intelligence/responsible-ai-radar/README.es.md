# Responsible AI Radar — evaluación de IA basada en evidencias

[English](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Portfolio](../../README.md)

**En desarrollo — definición de producto, diseño de evaluación y arquitectura; implementación pendiente.**

## Resumen

Iniciativa de producto propia para ayudar a los equipos a evaluar sistemas y casos de uso de IA mediante preguntas estructuradas, clasificación de riesgos, evidencias trazables y recomendaciones priorizadas. Su objetivo es apoyar decisiones humanas, no certificar el cumplimiento legal.

## Problema de negocio

La adopción de IA puede avanzar más rápido que la capacidad de identificar riesgos de forma coherente. Las listas de comprobación dispersas y las evaluaciones no estructuradas dificultan reproducir decisiones, explicar hallazgos y priorizar acciones.

## Mi papel

Lidero la definición del producto, las decisiones técnicas, la especificación y la revisión, utilizando IA como asistente de ingeniería. Los documentos originales identifican al propietario del proyecto como responsable de la aprobación técnica. La revisión independiente asistida por IA se separa de la elaboración; la responsabilidad final es humana.

## Alcance del producto

El PRD v0.2 define una evaluación guiada de un sistema o caso de uso de IA. Seis dimensiones iniciales: privacidad, seguridad, transparencia, sesgo, supervisión humana y cumplimiento. Se prevé obtener riesgos, criticidad, evidencias, recomendaciones y un plan de acción. El ejecutor inicial tiene un alcance menor: un piloto de privacidad. Las especificaciones del flujo de producto y la rúbrica de privacidad siguen en borrador.

## Arquitectura y decisiones

El diseño aprobado separa la preparación del dataset, la coordinación de ejecución, la evaluación/consolidación y las evidencias/informes en un único paquete modular. Python >= 3.13 es el objetivo de compatibilidad aprobado, con Python 3.14 como línea inicial de desarrollo; la compatibilidad aún debe demostrarse. Se prevé una CLI ligera y un composition root. El ADR-002 define una evaluación basada en evidencias: contratos de resultado explícitos, evaluador/crítico separado, comprobaciones deterministas y gobernanza humana. Las bibliotecas concretas, el modelo/proveedor, la persistencia duradera y el despliegue siguen abiertos.

## Evaluación y seguridad

El dataset documental de privacidad v0.1 contiene 19 escenarios sintéticos, entre ellos información insuficiente, evidencias sin respaldo, entradas contradictorias y rechazo de respuestas candidatas. Define comportamientos esperados y prohibidos, sin exigir una redacción exacta. La especificación aprobada distingue validación estructural, comprobaciones deterministas, evaluación semántica y revisión humana. Los errores técnicos y los casos no evaluados no deben interpretarse como aprobación.

## Metodología de ingeniería

El repositorio contiene PRD, especificaciones, diseño técnico, decisiones arquitectónicas, hallazgos de revisión, estrategia de pruebas y seguimiento del progreso versionados. Se utilizan cambios acotados, revisión independiente asistida por IA y aprobación humana explícita antes de integrar. La implementación depende de decisiones resueltas, no del volumen de código generado por IA.

## Evidencias y estado actual

La rama principal contiene la definición de producto, tres especificaciones, TDD-001, ADR-001, ADR-002 y el dataset sintético de privacidad. La especificación del ejecutor y las decisiones arquitectónicas están aprobadas; la primera etapa de planificación de la fase cero está cerrada. Los directorios de código y pruebas contienen archivos de reserva, no una aplicación ejecutable. Existen decisiones adicionales propuestas sin integrar. No se ha demostrado una ejecución de evals, benchmark de modelos, despliegue productivo ni certificación de cumplimiento. Es un caso de arquitectura y metodología, no un producto terminado.

## Próximo hito

Resolver las decisiones pendientes de la base tecnológica, implementar el ejecutor acotado y ejecutar el contrato de evaluación aprobado sobre el piloto sintético. Registrar pruebas y resultados reales de compatibilidad antes de afirmar capacidades de ejecución.

[Architecture](architecture.md) · [Engineering and evaluation evidence](engineering-evidence.md)
