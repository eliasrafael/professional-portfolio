# Bela — orquestación de agentes y automatización de contenidos

[English](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Portfolio](../../README.md)

**En desarrollo — infraestructura de agentes operativa según comprobaciones históricas; estabilización integral pendiente.**

## Resumen

Bela es un proyecto para coordinar investigación asistida por IA, preparación de contenidos, revisión editorial y flujos operativos. Combina OpenClaw para la coordinación de agentes, n8n para integraciones y ejecución determinista de flujos, y Supabase para datos operativos y trazabilidad. Busca sustituir interacciones aisladas con modelos por un proceso controlado y repetible.

## Mi papel

Lidero la arquitectura, las decisiones de configuración, la planificación de integraciones, el diagnóstico operativo y la aprobación de cambios, con implementación y revisión asistidas por IA. Priorizo autonomía acotada, evidencias y control humano frente a ejecución sin restricciones.

## Arquitectura

Bela actúa como coordinadora. Los roles lógicos documentados abarcan investigación, contenidos, revisión editorial y operaciones. Las responsabilidades operativas incluyen publicación, analítica e infraestructura. Son responsabilidades, no una afirmación de que cada personaje sea un agente independiente desplegado. El ciclo previsto conecta investigación, contenido, revisión, aprobación, ejecución y retroalimentación.

## Integración y persistencia

Los informes históricos describen flujos n8n para descubrimiento, preparación de contenido, generación de medios, publicación y métricas. OpenClaw realiza trabajo asistido por modelos; n8n ejecuta llamadas explícitas a APIs y tareas programadas; Supabase es la capa de persistencia de contenidos, ejecuciones, auditoría y costes. En junio de 2026 se registró la validación de generación de medios. No se verificaron de forma independiente el flujo productivo completo ni todos los canales de publicación.

## Seguridad y operaciones

El enfoque utiliza espacios de trabajo aislados, permisos de herramientas acotados, enrutamiento explícito, aprobación de acciones sensibles y diagnóstico de solo lectura antes de cambiar el entorno. Las auditorías históricas detectaron tiempos de espera del ejecutor y presión sobre recursos. Una fase posterior de mantenimiento se detuvo por falta de una copia de seguridad verificable. Detenerse, en lugar de ampliar privilegios o proceder sin recuperación fiable, fue una decisión operativa deliberada.

## Evidencias y estado

Los informes operativos de octubre de 2026 registran comprobaciones satisfactorias de la pasarela y de respuesta directa del agente. Los informes de noviembre describen inventario y diagnóstico de solo lectura, con mantenimiento bloqueado por requisitos de copia y fiabilidad. Son registros históricos, no una inspección nueva de infraestructura activa. El modelo conceptual de datos y la gobernanza documentada no implican que todos los contratos estén implementados físicamente.

## Próximo hito

Estabilizar el entorno y verificar copias recuperables, permisos y flujos de extremo a extremo antes de ampliar autonomía. El MVP de afiliación y la automatización de vídeo son extensiones previstas. El acceso a una API no demuestra una integración validada; la hoja de ruta de vídeo distingue investigación, pilotos aislados y aprobación del despliegue.

[Architecture](architecture.md) · [Engineering and operational evidence](engineering-evidence.md)
