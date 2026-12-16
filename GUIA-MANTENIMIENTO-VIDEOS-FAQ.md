# Guía de mantenimiento SIGNED365 Evolution · Videos y FAQ

## Videos en Recursos
1. Guardar MP4 y miniatura en assets/vid/videos_guia/ e imgs_guia/ respectivamente. Conservar mayúsculas de extensiones y nombres exactos.
2. En pginter/recursos.html duplicar una tarjeta article existente, con id único y permanente (preferiblemente guia-nombre). Actualizar h2/h3, descripción, alt, data-video-src y data-video-title. Conservar .video-player, .video-play-button y .video-media.
3. Asignar al botón data-dv-id un código libre autorizado y data-dv-section del catálogo. No copiar el ID de otro video. El catálogo V3.2 admite el_001 a el_300; el_300 es el único código numerado no utilizado en el inventario V10-4.2. Confirmar disponibilidad antes de usarlo.
4. resource-share.js genera WhatsApp y Copiar enlace automáticamente para article[id] con data-video-src. No duplicar botones manualmente. Conserva el_277 y el_278 como IDs funcionales compartidos; no distinguen el tutorial en AnalyticsDv. Solicitar ampliación del catálogo para asignar dos IDs por tutorial.
5. AnalyticsDv mide intento_video al pulsar y reproduccion_video al primer playing local. YouTube no confirma reproducción real. compartir_recurso mide clic, no envío o copia exitosa. No enviar URL ni título del visitante.
6. Revisar SEO y datos estructurados si el contenido nuevo requiere actualizar el listado. No inventar fechas ni duración.
7. Comprobar miniatura, reproducción, enlaces con #id, móvil, modo oscuro y consentimiento.

## Preguntas frecuentes
1. Editar js/faq-content.js, duplicar un bloque details[data-v8-faq-item] con summary y respuesta. Conservar data-v8-faq-category y usar una categoría existente o revisar filtros si se añade otra.
2. Asignar al summary un ID libre autorizado, data-dv-section="contenido". Mantener los IDs de preguntas existentes aunque cambie el orden o texto. No reutilizar IDs retirados.
3. Revisar FAQ principal y faq-emb; el motor bloquea analítica dentro de iframes. El script de contenido genera mainEntity desde las preguntas; verificar el resultado y filtros.
4. La apertura individual envía label=abrir_faq, action=abrir_faq, category=faq; el cierre no genera evento. El enlace hacia FAQ conserva action=abrir_pagina y category=navegacion.
5. Actualizar INVENTARIO-ANALYTICSDV.csv y solicitar ampliación del catálogo antes de superar 300 códigos. No asignar códigos no autorizados.

## Versionamiento y publicación
- Si cambia un JS o CSS, calcular SHA-256 y usar los primeros 12 caracteres en todas las referencias HTML afectadas. Si solo cambia HTML, no cambiar hashes de JS intactos.
- Ejecutar node tests/analyticsdv.test.cjs y node tests/resource-share.test.cjs con Node 22. Pruebas simuladas, sin tráfico real.
- Respaldar hosting; subir recursos nuevos, scripts y después HTML. Purgar caché y comprobar versiones. No borrar recursos existentes.
- Mantener transportEnabled, extendedEnabled y extraViewsEnabled en false hasta autorización expresa. No modificar GitHub desde ChatGPT ni Supabase desde este proyecto.
