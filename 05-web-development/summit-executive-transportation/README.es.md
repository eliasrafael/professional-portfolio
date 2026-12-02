# Summit Executive Transportation — captación fiable y medición de conversiones

[English](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Portfolio](../../README.md)

> Borrador privado del portafolio. La identificación del cliente, las imágenes del sitio y la publicación externa requieren autorización del cliente. Evidencia histórica hasta el 13 de noviembre de 2026; sin nueva prueba en producción.

## Contexto y problema de negocio

Un sitio estadounidense de transporte ejecutivo necesitaba solicitudes de reserva más fiables, mejor experiencia móvil, SEO técnico, gobernanza del código y medición de conversiones. Se recuperó una copia pública anterior y se versionó en Git; fue una modernización de un sitio existente, no una atribución del diseño original.

## Mi papel

Realicé análisis técnico, diseño de integraciones, implementación y validación mediante ingeniería asistida por IA y supervisión humana. Mi aportación abarcó recuperación y versionado del código, ajustes responsivos, fiabilidad del formulario, instrumentación analítica, consentimiento, empaquetado y documentación operativa. La gestión de campañas y los resultados comerciales quedan fuera del caso.

## Solución

Se mantuvo el sitio estático HTML/CSS/JavaScript mediante ramas y pull requests de Git. El formulario migró de un proveedor externo con fallos a Formspree. El envío asíncrono distingue aceptación, rechazo, límite de solicitudes e incertidumbre; evita envíos duplicados durante un ciclo pendiente e ignora respuestas tardías tras el tiempo de espera. Solo una respuesta aceptada del proveedor emite el evento de conversión, sin información del pasajero en su carga útil. Se conserva el POST nativo como alternativa cuando JavaScript no está disponible.

## Arquitectura y medición

El formulario envía los datos al proveedor; una aceptación confirmada genera un evento por ciclo satisfactorio. Google Tag Manager dirige el evento a GA4 y Google Ads, sujeto al consentimiento aplicable. Los clics en teléfono y correo son interacciones distintas: no prueban una llamada completada ni una reserva. Los registros históricos describen una configuración independiente para llamadas cualificadas, no llamadas atribuidas a anuncios verificadas. Cloudflare Workers sirve activos estáticos, con publicación manual separada de GitHub y GTM. Véase el documento de arquitectura.

## Privacidad, SEO y usabilidad

El cargador de consentimiento condiciona los scripts opcionales de analítica y publicidad a una decisión afirmativa, evita convertir un consentimiento anterior solo analítico en publicitario y permite rechazo y retirada. El código y la evidencia de CI respaldan la implementación; no constituyen certificación legal ni comprobación independiente de la configuración activa de GTM. Se abordaron el diseño responsivo, el foco por teclado y la retroalimentación de estado. El SEO técnico incluyó canonical, robots.txt y sitemap.xml, sin afirmar mejoras de posicionamiento ni envío del sitemap.

## Decisiones de ingeniería y tratamiento de fallos

La aceptación del proveedor es el límite de conversión, no un parámetro de URL ni un clic. Se distingue el rechazo definitivo de un timeout o fallo de servidor incierto, conservando los datos del formulario en estados inciertos. El ZIP del sitio, la publicación de GTM y el despliegue de alojamiento permanecen separados para facilitar revisión y rollback coordinado. El evento de medición no incluye campos personales de la reserva.

## Validación y resultados

La documentación histórica registra un envío real autorizado con confirmación y notificación por correo el 30 de octubre de 2026, eventos de prueba de GA4 y Google Ads e instrumentación publicada en GTM. GitHub Actions registra el 13 de noviembre de 2026 comprobaciones satisfactorias de sintaxis JavaScript, plantillas de consentimiento, empaquetado y una comprobación separada de marcadores de despliegue público del sitio actualizado. Son resultados de ingeniería, no atribución ni rendimiento publicitario. La comprobación obtuvo seis archivos públicos y verificó marcadores, no igualdad binaria como condición de aceptación. No se hicieron nuevos envíos ni pruebas publicitarias en producción para este portafolio.

## Limitaciones y publicación

No se afirman CPL, ROAS, ingresos, incremento de leads, posicionamiento SEO ni resultados de llamadas elegibles. La configuración actual de consentimiento en GTM, la aprobación legal de la política de noviembre y la atribución real no se verificaron de forma independiente. Se excluyen código original, identificadores de cuentas, endpoint del formulario, identificadores de seguimiento, registros de clientes y documentación operativa privada. Se incluyen dos capturas seleccionadas por el propietario para revisión privada: la portada pública original y una vista previa de Tag Manager con identificadores de medición ocultos. La portada conserva los contactos comerciales, testimonios y retrato publicados en el sitio; quedan pendientes los derechos de publicación y la revisión de privacidad. La publicación permanece bloqueada hasta la autorización del cliente y la revisión final.

## Stack

HTML · CSS · JavaScript · Git/GitHub · GitHub Actions · Cloudflare Workers Static Assets · Formspree · GTM · GA4 · Google Ads · technical SEO

[Architecture](architecture.md) · [Validation](validation.md) · [Evidencias visuales](screenshots/README.es.md)

## Evidencias visuales

[Sitio web — portada de escritorio](screenshots/README.es.md)

[![Google Tag Manager — vista previa](screenshots/tag-manager-preview.png)](screenshots/README.es.md)

La captura muestra etiquetas detectadas, etiquetas de inicialización/consentimiento activadas y etiquetas de conversión no activadas en el evento mostrado. Ilustra la configuración y el estado de la vista previa, no la entrega correcta de conversiones ni el cumplimiento legal.
