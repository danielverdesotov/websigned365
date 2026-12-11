/* SIGNED365 V10-3 | Programación y notificación de anuncios */
(() => {
    'use strict';

    // 01. Configuración y estado.
    const configUrl = new URL('announcement-config.js', document.currentScript.src);
    const bell = document.getElementById('announcement-bell');
    const mount = document.getElementById('announcement-mount');
    if (!bell || !mount) return;
    let config = window.SIGNED365_ANNOUNCEMENT_CONFIG;
    let controller, timer, currentKey = null, opened = false, polling = false;
    const seenMemory = new Set();
    const badge = document.createElement('span');
    badge.className = 'announcement-badge';
    badge.textContent = '1';
    badge.hidden = true;
    badge.setAttribute('aria-hidden', 'true');
    bell.append(badge);

    // 02. Vigencia en Ecuador continental (UTC-05:00).
    function timestamp(value) {
        if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(value || '')) return NaN;
        return Date.parse(value + '-05:00');
    }
    function eligible(c) {
        if (!c?.enabled) return false;
        const publication = c.publication || { mode: 'permanent' };
        if (publication.mode === 'permanent') return true;
        if (publication.mode !== 'scheduled') return false;
        const start = timestamp(publication.start);
        const end = timestamp(publication.end);
        return start <= Date.now() && Date.now() < end;
    }

    // 03. Registro por campaña, navegador y dispositivo.
    function seen(key) {
        try { return seenMemory.has(key) || localStorage.getItem(key) === '1'; }
        catch (_) { return seenMemory.has(key); }
    }
    function mark(key) {
        seenMemory.add(key);
        try { localStorage.setItem(key, '1'); } catch (_) {}
        updateBadge(key);
    }
    function updateBadge(key) {
        badge.hidden = seen(key);
        bell.setAttribute('aria-label', badge.hidden ? 'Abrir anuncio importante' : 'Abrir anuncio importante: 1 nuevo');
    }

    // 04. Reconstruir únicamente el componente de anuncios.
    function refresh() {
        const key = eligible(config) ? JSON.stringify(config) : '';
        if (key === currentKey) return;
        clearTimeout(timer);
        if (opened) mount.querySelector('#announcement')?.dispatchEvent(
            new CustomEvent('signed365:announcement-state', { detail: { open: false } })
        );
        controller?.abort();
        mount.replaceChildren();
        opened = false;
        bell.hidden = true;
        badge.hidden = true;
        bell.setAttribute('aria-expanded', 'false');
        currentKey = key;
        if (!key) return;

        controller = new AbortController();
        const signal = controller.signal;
        window.SIGNED365_renderAnnouncement(config, signal);
        const root = mount.querySelector('#announcement');
        const panel = mount.querySelector('#announcement-panel');
        const close = mount.querySelector('#announcement-close');
        if (!root || !panel || !close) return;
        const seenKey = 'signed365-announcement-seen:' + config.campaignId;
        let previousFocus;
        updateBadge(seenKey);

        function setOpen(value, focus = false) {
            if (value && !eligible(config)) return;
            if (value === opened) return;
            if (value) previousFocus = document.activeElement;
            opened = value;
            root.classList.toggle('is-open', value);
            panel.setAttribute('aria-hidden', String(!value));
            panel.inert = !value;
            bell.setAttribute('aria-expanded', String(value));
            root.dispatchEvent(new CustomEvent('signed365:announcement-state', { detail: { open: value } }));
            if (value) mark(seenKey);
            if (focus) {
                if (value) close.focus();
                else if (!bell.hidden) bell.focus();
                else previousFocus?.focus();
            }
        }
        close.addEventListener('click', () => setOpen(false, true), { signal });
        bell.addEventListener('click', () => {
            clearTimeout(timer);
            setOpen(true, true);
        }, { signal });
        document.addEventListener('keydown', event => {
            const dialog = document.querySelector('.sd-cookie-dialog');
            if (event.key === 'Escape' && opened && (!dialog || dialog.hidden)) setOpen(false, true);
        }, { signal });
        window.addEventListener('storage', event => {
            if (event.key === seenKey) updateBadge(seenKey);
        }, { signal });
        if (config.autoOpen && !seen(seenKey)) {
            timer = setTimeout(() => {
                if (!seen(seenKey)) setOpen(true);
            }, Math.max(0, Number(config.delay) || 0));
        }
    }

    // 05. Consultar configuración publicada cada 30 segundos.
    // No recargar la página ni consultar los archivos de video.
    function poll() {
        if (polling || document.hidden || location.protocol === 'file:') return;
        polling = true;
        const script = document.createElement('script');
        const url = new URL(configUrl);
        url.searchParams.set('check', String(Date.now()));
        script.src = url.href;
        function finish(success) {
            if (success) config = window.SIGNED365_ANNOUNCEMENT_CONFIG;
            script.remove();
            polling = false;
            refresh();
        }
        script.onload = () => finish(true);
        script.onerror = () => finish(false);
        document.head.append(script);
    }
    refresh();
    setInterval(refresh, 1000);
    setInterval(poll, 30000);
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) { refresh(); poll(); }
    });
})();
