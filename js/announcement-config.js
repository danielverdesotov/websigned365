/* ============================================================
   SIGNED365 | EVOLUTION V8-3.2 | CONFIGURACIÓN DEL ANUNCIO
   Editar únicamente este archivo para cambiar la campaña.
   ============================================================ */
window.SIGNED365_ANNOUNCEMENT_CONFIG = {

    /* 01. ACTIVACIÓN Y MODALIDADES
       enabled: false = desactivar anuncio y campana.
       image         = imagen con enlace externo.
       youtube       = reproductor YouTube sin portada propia.
       local         = reproductor MP4 sin portada propia.
       youtube-cover = imagen; al pulsar, reproduce YouTube.
       local-cover   = imagen; al pulsar, reproduce MP4.
       Cambiar únicamente mode; conservar los demás bloques.
    */
    enabled: true, /* Prender/Apagar ANUNCIO */
    mode: 'local-cover',

    /* 01.1. Publicación (hora Ecuador continental, UTC-05:00).
       permanent: inmediata hasta deshabilitar.
       scheduled: inicio inclusivo y fin exclusivo.
       Formato: AAAA-MM-DDTHH:mm:ss (sin zona horaria) 2026-12-23T19:00:00.
    */
    publication: {
        mode: 'scheduled',
        start: '2026-12-24T11:30:00',
        end: '2026-12-26T00:00:00'
    },

    /* 02. TEXTOS */
    title: 'Información importante',
    kicker: 'SIGNED365 TE INFORMA',
    note: '.:: Feliz Navidad::.',
    playLabel: 'RECIBE TU REGALO AQUÍ',
    /* Enlace de la nota inferior; usar '' para mostrar solo texto. */
    noteUrl: 'https://www.instagram.com/signed365/',

    /* 03. IMAGEN | Ruta relativa a la raíz del sitio */
    image: 'assets/popup/navidad-sig365.png',
    imageAlt: 'Anuncio importante de SIGNED365',

    /* 04. YOUTUBE | Copiar solo el atributo src del iframe.
       Se convierte al dominio de privacidad mejorada.
       Requiere autorización de la categoría marketing.
    */
    youtube: {
        src: 'https://www.youtube.com/embed/3SAsidDqey4?si=citx9dttCBaADxzR',
        title: 'Streaming de Lanzamiento'
    },

    /* 05. VIDEO LOCAL | Ejemplos: anuncio.mp4 (raíz),
       assets/vid/anuncio.mp4 (carpeta de videos).
       Subir el archivo antes de seleccionar local o local-cover.
    */
    localVideo: {
        src: 'assets/vid/vid_popup/navidad-signed365.mp4',
        type: 'video/mp4',
        loop: true,
        muted: false
    },

    /* 06. ENLACE EXTERNO | Usado en modalidad image */
    url: 'https://app.signed365.com/login',
    openNewTab: true,

    /* 07. APERTURA Y CAMPAÑA
       delay en milisegundos; 5000 = 5 segundos.
       Cambiar campaignId para mostrar una nueva campaña
       una vez por sesión, incluso si ya se mostró la anterior.
       Al cerrar se detiene el video y se restaura la portada.
    */
    autoOpen: true,
    delay: 5000,
    campaignId: 'anuncio-sri-v10-3',
    showBell: true,

    /* ========================================================
       08. FONDO DECORATIVO DE LA PORTADA
       Aplica a image, youtube-cover y local-cover.
       No modifica el reproductor ni el fondo de la página.
       ======================================================== */

    background: {

        /* 08.1. Activar el fondo decorativo */
        enabled: true,

        /* 08.2. Usar la imagen de la sección 03 automáticamente.
           false = utilizar customImage. */
        useCoverImage: true,

        /* 08.3. Ruta alternativa relativa a la raíz del sitio */
        customImage: '',

        /* 08.4. Desenfoque en píxeles (0 a 100) */
        blur: 10,

        /* 08.5. Opacidad de la imagen (0 a 1) */
        opacity: 0.85,

        /* 08.6. Ampliación para reducir los bordes del filtro */
        scale: 1.20,

        /* 08.7. Color alternativo si no hay imagen de fondo */
        fallbackColor: 'rgb(205, 230, 240)'


    }
};
