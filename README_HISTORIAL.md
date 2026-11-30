# SIGNED365 · HISTORIAL README

V8 | Ajuste de Recursos y FAQ según bocetos PDF.
Se conservan las cabeceras, pie de página y scripts compartidos.
Imágenes temporales: placehold.co.
Enlaces pendientes: href="#sinlink".

# SIGNED365 · EVOLUTION V7

## Cambios
- Fondos motivo_b.png y motivo_n.png desde assets/ según tema.
- Slider sincronizado de laptop y celular en el inicio y soluciones; transición de 3 segundos mediante js/v4.js.
- Controlador único de tema y navegación: js/v7-shared.js. Se desactivó la carga duplicada de main.js, internas.js y v5.js en las páginas actualizadas.
- Reproductor de la página pginter/factuelectro.html dentro de laptop CSS. Su URL sigue siendo independiente y configurable en `data-video-src`.
- Estilos adicionales aislados en css/v7.css.

## Uso
Abrir index.html. Las páginas internas están en pginter/. Mantener las rutas de assets/, css/ y js/.

## Observaciones
El video de YouTube requiere que el propietario permita la inserción. Algunos recursos de la carpeta de videos no se adjuntaron y no se incluyen. Las capturas no disponibles se sustituyeron temporalmente por una imagen existente.
El sitio usa Bootstrap y Google Fonts por CDN; para uso totalmente desconectado deben descargarse y servirse localmente.

# SIGNED365 · Web Evolution V8

Actualización sobre la V7 con `index.html` más reciente aportado por el propietario.

## Implementado
- Anuncio compartido y centrado con entrada y salida fade. Editar contenido, imagen, enlace y tiempo en `js/announcement-shared.js`.
- Imagen del anuncio: `assets/popup/popup-reservacion.png`. La campana y la apertura a los 5 segundos continúan activas.
- Corrección del slider laptop + celular del home en `css/v8.css`, sin modificar los mockups de Soluciones.
- Páginas internas `pginter/recursos.html` y `pginter/faq.html`. Contienen contenido inicial y filtros/búsqueda funcionales (`js/v8-pages.js`).
- CSS y JavaScript nuevos separados, comentados y con rutas relativas desde `pginter`.

## Archivos a conservar de tu servidor
`assets/vid/`, imágenes adicionales de `assets/plataforma/` y otros recursos que no hayas entregado.
El ZIP incluye la base V7 disponible; no reemplaces los archivos multimedia originales por carpetas incompletas. Fusiona la carpeta de proyecto conservando los recursos adicionales.

## Pendiente de cotejar
Los PDF específicos de los bocetos de Recursos y FAQ no estaban presentes en los archivos recibidos al generar esta entrega. Revisar su distribución y textos cuando estén disponibles. Los contenidos nuevos son referencias iniciales y deben aprobarse antes de publicar.

## GitHub
El repositorio `danielverdesotov/websigned365` fue consultado con permiso de lectura, sin permiso de escritura. Esta entrega no se publicó automáticamente en GitHub.

# SIGNED365 · Web Evolution by DAV2 V6 (primera página interna)

- `index.html`: home V5 con enlace a la nueva página y anuncio compartido.
- `pginter/facturacion-electronica.html`: página interna basada en el wireframe adjunto.
- `css/internas.css` y `js/internas.js`: estilos y funciones de páginas internas.
- `js/announcement-shared.js`: **única configuración del anuncio** para home e internas (imagen, texto, enlace, retraso).
- `assets/anuncio-importante.svg`: imagen compartida del anuncio.
- `css/` y `js/`: archivos V5 conservados; `js/announcement.js` mantiene la apertura/cierre.

Para probar: abrir `index.html` o `pginter/facturacion-electronica.html` en un navegador. La carga de fuentes, Bootstrap, imágenes de placehold.co y enlaces externos requiere conexión a Internet.

Los textos comerciales de la nueva página son propuestas de maquetación sujetas a aprobación. Los enlaces de demo y otras soluciones son provisionales. El anuncio se muestra una vez por sesión y puede reabrirse desde la campana. No incluye backend ni modifica la aplicación SIGNED365.