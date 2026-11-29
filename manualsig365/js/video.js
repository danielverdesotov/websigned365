/* Reproductor común: YouTube, archivos locales y código iframe.
   El código embed se analiza sin insertar HTML ni ejecutar scripts. */
(() => {
    function resolve(source) {
        if (source.trim().startsWith('<')) {
            const parsed = new DOMParser().parseFromString(source, 'text/html');
            source = parsed.querySelector('iframe')?.getAttribute('src') || '';
        }
        if (!source) throw new Error('Fuente vacía');
        const url = new URL(source, document.baseURI);
        if (!['http:', 'https:', 'file:'].includes(url.protocol)) throw new Error('Protocolo no permitido');
        const host = url.hostname.toLowerCase();
        if (['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be', 'www.youtube-nocookie.com', 'youtube-nocookie.com'].includes(host)) {
            const id = host === 'youtu.be' ? url.pathname.split('/')[1] : url.searchParams.get('v') || url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1];
            if (!/^[\w-]{11}$/.test(id || '')) throw new Error('Identificador YouTube inválido');
            const embed = new URL('https://www.youtube.com/embed/' + id);
            const start = url.searchParams.get('start') || url.searchParams.get('t');
            if (start && /^\d+s?$/.test(start)) embed.searchParams.set('start', parseInt(start, 10));
            return { url: embed.href, local: false };
        }
        const local = /\.(mp4|webm|ogv|ogg|m4v)$/i.test(url.pathname);
        if (!local && url.protocol !== 'https:') throw new Error('Embed requiere HTTPS');
        return { url: url.href, local };
    }
    document.querySelectorAll('[data-video-source]').forEach(container => {
        try {
            const source = resolve(container.dataset.videoSource);
            const player = document.createElement(source.local ? 'video' : 'iframe');
            player.src = source.url;
            player.title = container.dataset.videoTitle || 'Video instructivo';
            if (source.local) {
                player.controls = true;
                player.preload = 'metadata';
                player.playsInline = true;
            } else {
                player.referrerPolicy = 'strict-origin-when-cross-origin';
                player.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
                player.allowFullscreen = true;
            }
            container.append(player);
        } catch (_) {
            container.textContent = 'No se pudo configurar el video. Contacta con soporte.';
        }
    });
})();
