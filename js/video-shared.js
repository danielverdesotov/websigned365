/* SIGNED365 V8-3.6 | 01. Reproductores compartidos */
(() => {
    'use strict';
    let marketing = false;
    function readConsent() {
        try {
            const cfg = window.SIGNED365_COOKIES_CONFIG;
            const saved = JSON.parse(localStorage.getItem(cfg.storageKey));
            marketing = saved?.version === cfg.version && saved.preferences?.marketing === true;
        } catch (_) {}
    }
    document.addEventListener('DOMContentLoaded', readConsent, { once: true });
    const players = [...document.querySelectorAll('.video-player[data-video-src]')];
    /* 02. Validar URL de YouTube y extraer identificador. */
    function youtubeId(url) {
        if (url.protocol !== 'https:') return null;
        if (['youtu.be', 'www.youtu.be'].includes(url.hostname)) return url.pathname.split('/')[1];
        if (['youtube.com', 'www.youtube.com', 'm.youtube.com', 'www.youtube-nocookie.com', 'youtube-nocookie.com'].includes(url.hostname)) {
            if (url.pathname === '/watch') return url.searchParams.get('v');
            if (['embed', 'shorts', 'live'].includes(url.pathname.split('/')[1])) return url.pathname.split('/')[2];
        }
        return null;
    }
    /* 03. Crear reproductor únicamente por interacción. */
    players.forEach(box => {
        const button = box.querySelector('.video-play-button');
        const media = box.querySelector('.video-media');
        if (!button || !media) return;
        button.addEventListener('click', () => {
            let url;
            try { url = new URL(box.dataset.videoSrc, location.href); } catch (_) { return; }
            const id = youtubeId(url);
            let player;
            if (id && /^[A-Za-z0-9_-]{11}$/.test(id)) {
                if (!marketing) {
                    window.SIGNED365_openCookieSettings?.();
                    return;
                }
                player = document.createElement('iframe');
                player.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
                player.title = box.dataset.videoTitle || 'Video SIGNED365';
                player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
                player.allowFullscreen = true;
                player.referrerPolicy = 'strict-origin-when-cross-origin';
            } else {
                if (!['https:', 'http:'].includes(url.protocol) && !(location.protocol === 'file:' && url.protocol === 'file:')) return;
                player = document.createElement('video');
                player.src = url.href;
                player.controls = true;
                player.playsInline = true;
                player.preload = 'none';
            }
            media.replaceChildren(player);
            media.hidden = false;
            button.hidden = true;
            if (player.tagName === 'VIDEO') player.play().catch(() => {});
        });
    });
    /* 04. Retirar reproductores externos al revocar autorización. */
    document.addEventListener('signed365:cookie-consent', event => {
        marketing = event.detail?.marketing === true;
        if (marketing) return;
        players.forEach(box => {
            const media = box.querySelector('.video-media');
            if (!media?.querySelector('iframe')) return;
            media.replaceChildren();
            media.hidden = true;
            box.querySelector('.video-play-button').hidden = false;
        });
    });
})();
