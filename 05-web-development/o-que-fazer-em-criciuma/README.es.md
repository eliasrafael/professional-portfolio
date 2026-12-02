# O que fazer em Criciúma — modernización de WordPress y entrega controlada

[English](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Portfolio](../../README.md)

**Portal turístico existente; modernización preparada en preproducción, publicación pendiente.**

## Resumen

Portal local de turismo y gastronomía con lugares de interés, clasificaciones de restaurantes e información del destino. Este caso se centra en modernizar una instalación WordPress existente, mejorar contenidos y SEO técnico y preparar una publicación controlada sin sustituir los datos operativos de producción.

## Problema de negocio

Un sitio heredado contiene código propio, componentes de terceros, diseños Elementor almacenados en la base de datos, medios y registros de visitantes. Copiar toda la base de preproducción sobre producción podría perder datos operativos e introducir configuraciones específicas del entorno.

## Mi papel

Lidero la modernización, investigación técnica, mejoras SEO, planificación de publicación y revisión, con ingeniería asistida por IA y aprobación explícita para los cambios en producción.

## Implementación

El repositorio original contiene un tema hijo, mu-plugins propios, scripts de mantenimiento y validación en PHP y Python, un script JavaScript de auditoría responsive y flujos GitHub Actions. Los cambios registrados en noviembre de 2026 incluyen corrección de referencias de marca heredadas, títulos y descripciones, imágenes sociales, metadatos turísticos, limpieza de plantillas y configuración de fuentes/caché. Las comprobaciones SEO cubren metadatos renderizados, datos estructurados, URLs canónicas, sitemap, indexabilidad, textos alternativos y enlaces internos.

## Arquitectura y estrategia de publicación

Producción, preproducción y control de versiones tienen responsabilidades separadas. Git conserva código y cambios reproducibles; los diseños Elementor y ciertos ajustes residen en la base de WordPress. El manifiesto permite cambios en 21 objetos seleccionados de contenido/configuración y transiciones a borrador de 22 plantillas heredadas. Otras tres plantillas requieren revisión separada. Se pueden promover claves específicas de opciones SEO/PWA; quedan excluidos estadísticas de visitantes, usuarios, comentarios, formularios, ajustes ajenos, cachés generadas y la sustitución completa de la base productiva. La herramienta PHP define exportación, validación de solo lectura y aplicación protegida. Python valida el manifiesto con instantáneas de ambos entornos. La reescritura de URLs y la validación JSON/serialización forman parte del diseño.

## Validación y fiabilidad

El 18 de noviembre de 2026, GitHub registra auditorías previas de solo lectura, comprobaciones del sitemap y una simulación selectiva satisfactoria tras un intento fallido. Un plan histórico documenta diez URLs esenciales con HTTP 200 y una aceptación visual previa en 12 escenarios de escritorio/móvil. Sin embargo, la auditoría responsive versionada registra posteriormente 11 respuestas HTTP 429 de 12 escenarios y tres imágenes rotas en la única página HTTP 200. Un CI satisfactorio no implica que todas las comprobaciones del navegador hayan pasado. Se requiere nueva validación visual y HTTP antes de publicar.

## Resultados y próximo hito

El resultado demostrado es una modernización versionada y un mecanismo selectivo de publicación con protecciones documentadas. El manifiesto inspeccionado es un candidato, no un despliegue productivo autorizado. Confirmar una copia reciente recuperable, revisar divergencias, repetir la validación visual/SEO y obtener aprobación humana antes de aplicar cambios. No se afirman mejoras de tráfico, posicionamiento ni rendimiento.

[Architecture](architecture.md) · [Validation evidence](validation.md)
