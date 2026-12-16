/* ============================================================
   SIGNED365 | V8-3.2 | GENERACIÓN DEL ANUNCIO MULTIMEDIA
   ============================================================ */
(() => {
    'use strict';

    /* 01. CONFIGURACIÓN Y RUTAS */
    const siteRoot = new URL('../', document.currentScript.src);
    window.SIGNED365_renderAnnouncement = function (config, signal) {
        const mount = document.getElementById('announcement-mount');
        const bell = document.getElementById('announcement-bell');
        if (bell) bell.hidden = true;
        if (!config || !config.enabled || !mount) return;

        const modes = ['image', 'youtube', 'local', 'youtube-cover', 'local-cover'];
        const mode = modes.includes(config.mode) ? config.mode : 'image';
        const youtube = mode.startsWith('youtube');
        const cover = mode.endsWith('-cover');
        const local = mode.startsWith('local');

        /* 02. ESTRUCTURA COMPARTIDA */
        const root = document.createElement('aside');
        root.id = 'announcement';
        root.className = 'announcement';
        root.setAttribute('aria-label', 'Anuncio importante');
        root.innerHTML = `
            <div class="announcement-shade" id="announcement-shade" aria-hidden="true"></div>
            <section class="announcement-panel" id="announcement-panel" aria-labelledby="announcement-title" aria-hidden="true" inert>
                <div class="announcement-heading">
                    <div>
                        <span class="announcement-kicker"></span>
                        <h2 id="announcement-title"></h2>
                    </div>
                    <button class="announcement-close" id="announcement-close" data-dv-id="el_279" data-dv-section="anuncio" type="button" aria-label="Cerrar anuncio">×</button>
                </div>
                <div class="announcement-content">
                    <div class="announcement-stage"></div>
                    <p class="announcement-note"></p>
                    <p class="announcement-status" role="status"></p>
                    <div class="announcement-actions"></div>
                </div>
            </section>`;
        root.querySelector('.announcement-kicker').textContent = config.kicker;
        root.querySelector('#announcement-title').textContent = config.title;
        /* 02.1. Nota inferior con enlace opcional en nueva pestaña */
        const note = root.querySelector('.announcement-note');
        note.textContent = config.note || '';
        note.hidden = !config.note;
        if (config.note && config.noteUrl) {
            const url = new URL(config.noteUrl, siteRoot);
            if (['https:', 'http:'].includes(url.protocol)) {
                const link = document.createElement('a');
                link.href = url.href;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                link.textContent = config.note;
                note.replaceChildren(link);
            }
        }
        const stage = root.querySelector('.announcement-stage');
        const status = root.querySelector('.announcement-status');
        const actions = root.querySelector('.announcement-actions');
        let active = false;
        let consent = false;
        let consentReceived = false;

        /* 03. CONSENTIMIENTO | No cargar YouTube sin autorización */
        function readConsent() {
            try {
                const cfg = window.SIGNED365_COOKIES_CONFIG;
                if (!cfg) return false;
                const saved = JSON.parse(localStorage.getItem(cfg.storageKey));
                return saved?.version === cfg.version && saved.preferences?.marketing === true;
            } catch (_) {
                return false;
            }
        }
        document.addEventListener('signed365:cookie-consent', event => {
            consentReceived = true;
            consent = event.detail?.marketing === true;
            if (youtube && active && !consent) renderInitial();
        }, { signal });

        /* 04. FUNCIONES AUXILIARES */
        function clearMedia() {
            stage.querySelectorAll('video').forEach(video => {
                video.pause();
                video.removeAttribute('src');
                video.querySelectorAll('source').forEach(source => source.remove());
                video.load();
            });
            stage.replaceChildren();
            actions.replaceChildren();
            status.textContent = '';
        }

        function button(label, callback, parent = actions) {
            const element = document.createElement('button');
            element.type = 'button';
            element.className = 'announcement-media-button';
            element.dataset.dvId = "el_280";
            element.dataset.dvSection = "anuncio";
            element.textContent = label;
            element.addEventListener('click', callback);
            parent.append(element);
            return element;
        }

        function image() {
            const element = document.createElement('img');
            element.className = 'announcement-image';
            element.src = new URL(config.image, siteRoot).href;
            element.alt = config.imageAlt;
            return element;
        }

        /* ========================================================
           04.1. PORTADA CON FONDO DECORATIVO DINÁMICO
           La capa de fondo es independiente de la imagen principal.
           Las rutas se resuelven desde la raíz del sitio.
           ======================================================== */

        function imageWithBackground() {
            const wrapper = document.createElement('div');
            wrapper.className = 'announcement-image-wrapper';

            const picture = image();
            const settings = config.background;

            if (settings?.enabled === true) {
                wrapper.classList.add('has-decorative-background');

                /* Validar los valores numéricos de configuración. */
                function bounded(value, fallback, min, max) {
                    const number = Number(value ?? fallback);
                    return Number.isFinite(number)
                        ? Math.min(max, Math.max(min, number))
                        : fallback;
                }

                wrapper.style.setProperty('--announcement-bg-blur',
                    `${bounded(settings.blur, 20, 0, 100)}px`);
                wrapper.style.setProperty('--announcement-bg-opacity',
                    String(bounded(settings.opacity, 0.85, 0, 1)));
                wrapper.style.setProperty('--announcement-bg-scale',
                    String(bounded(settings.scale, 1.15, 1, 3)));

                const color = settings.fallbackColor || '#004470';
                if (CSS.supports('color', color)) {
                    wrapper.style.setProperty('--announcement-bg-color', color);
                }

                /* Seleccionar la misma portada o una imagen alternativa. */
                const path = settings.useCoverImage !== false
                    ? picture.src
                    : settings.customImage;

                if (path) {
                    try {
                        const url = new URL(path, siteRoot);
                        /* 04.1.1. Admitir archivos locales únicamente durante
                           pruebas del sitio abierto mediante file://. En hosting,
                           mantener la validación HTTP/HTTPS. */
                        const isWebImage = ['http:', 'https:'].includes(url.protocol);
                        const isLocalImage = siteRoot.protocol === 'file:'
                            && url.protocol === 'file:';

                        if (isWebImage || isLocalImage) {
                            /* Capa real de imagen, independiente de la portada. */
                            const backgroundImage = document.createElement('img');
                            backgroundImage.className = 'announcement-background-image';
                            backgroundImage.alt = '';
                            backgroundImage.setAttribute('aria-hidden', 'true');
                            backgroundImage.addEventListener('error', () => {
                                backgroundImage.remove();
                            });
                            backgroundImage.src = url.href;
                            wrapper.append(backgroundImage);
                        }
                    } catch (_) {
                        // Si la ruta no es válida, conservar el color alternativo.
                    }
                }
            }

            wrapper.append(picture);
            return wrapper;
        }

        function youtubeUrl() {
            const url = new URL(config.youtube.src);
            if (url.protocol !== 'https:' || !['www.youtube.com', 'www.youtube-nocookie.com', 'youtube.com'].includes(url.hostname) || !/^\/embed\/[\w-]+$/.test(url.pathname)) {
                throw new Error('URL embed no válida');
            }
            url.hostname = 'www.youtube-nocookie.com';
            url.searchParams.delete('si');
            url.searchParams.set('autoplay', '0');
            return url.href;
        }

        /* 05. REPRODUCTORES | Carga únicamente con el anuncio abierto */
        function play() {
            if (!active) return;
            if (youtube && !consent) {
                status.textContent = 'Para reproducir YouTube, autoriza Publicidad y personalización en tus preferencias de privacidad.';
                if (!actions.querySelector('[data-privacy]')) {
                    const privacy = button('Configurar privacidad', () => {
                        window.SIGNED365_openCookieSettings?.();
                    });
                    privacy.dataset.privacy = 'true';
                }
                return;
            }
            clearMedia();
            try {
                const frame = document.createElement('div');
                frame.className = 'announcement-media';
                if (youtube) {
                    const iframe = document.createElement('iframe');
                    iframe.src = youtubeUrl();
                    iframe.title = config.youtube.title;
                    iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';
                    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
                    iframe.allowFullscreen = true;
                    frame.append(iframe);
                } else if (local) {
                    const video = document.createElement('video');
                    video.controls = true;
                    video.playsInline = true;
                    video.preload = 'metadata';
                    video.loop = !!config.localVideo.loop;
                    video.muted = !!config.localVideo.muted;
                    const source = document.createElement('source');
                    const url = new URL(config.localVideo.src, siteRoot);
                    if (url.origin !== siteRoot.origin) throw new Error('El video debe estar alojado en el sitio');
                    source.src = url.href;
                    source.type = config.localVideo.type;
                    video.append(source);
                    source.addEventListener('error', () => {
                        status.textContent = 'No se pudo cargar el video. Verifica el archivo o inténtalo nuevamente.';
                    });
                    frame.append(video);
                }
                stage.append(frame);
            } catch (_) {
                status.textContent = 'No se pudo preparar el reproductor. Revisa la configuración.';
                button('Reintentar', renderInitial);
            }
        }

        /* 06. MODALIDADES DE PUBLICACIÓN */
        function renderInitial() {
            clearMedia();
            if (!active) return;
            if (mode === 'image') {
                const link = document.createElement('a');
                link.className = 'announcement-link';
            link.dataset.dvId = "el_281";
            link.dataset.dvSection = "anuncio";
                const url = new URL(config.url, siteRoot);
                if (['http:', 'https:'].includes(url.protocol)) link.href = url.href;
                if (config.openNewTab) {
                    link.target = '_blank';
                    link.rel = 'noopener noreferrer';
                }
                link.append(imageWithBackground());
                stage.append(link);
            } else if (cover) {
                /* 06.1. Portada independiente y botón inferior */
                const wrapper = document.createElement('div');
                wrapper.className = 'announcement-cover';
                wrapper.append(imageWithBackground());
                const trigger = button(config.playLabel, play, wrapper);
                trigger.classList.add('announcement-play');
                const icon = document.createElement('span');
                icon.className = 'announcement-play-icon';
                icon.setAttribute('aria-hidden', 'true');
                icon.textContent = '▶';
                trigger.prepend(icon);
                stage.append(wrapper);
            } else if (youtube && !consent) {
                button(config.playLabel, play);
                play();
            } else {
                play();
            }
        }

        /* 07. CICLO DE APERTURA Y CIERRE */
        root.addEventListener('signed365:announcement-state', event => {
            active = event.detail.open === true;
            if (active) {
                // Conservar consentimiento recibido en memoria si no hay almacenamiento.
                if (!consentReceived) consent = readConsent();
                renderInitial();
            } else {
                clearMedia();
            }
        });
        mount.replaceChildren(root);
        if (bell) bell.hidden = !config.showBell;
    };
})();
