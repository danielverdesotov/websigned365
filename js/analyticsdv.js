/* AnalyticsDv V10-4.7 | Seguimiento independiente y consentimiento.
   Nunca transmite URL, texto de controles, formularios ni datos de contacto. */
(() => {
    'use strict';
    const cfg = window.SIGNED365_DV_CONFIG;
    if (!cfg || location.origin !== 'https://signed365.com' ||
        window.top !== window.self || window.Signed365DvConsent) return;
    const page = cfg.pages[location.pathname] || cfg.extraPages[location.pathname];
    if (!page) return;
    const prefix = 'adv:' + cfg.key;
    let active = false, visitor, session, last = 0, viewed = false;
    let campaign, external, externalUntil = 0, receivedExternal;
    const timeout = 1800000;
    const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
    let storageUnavailable = false;
    let recent = new WeakMap();
    const extraPage = !cfg.pages[location.pathname];
    const labelPattern = /^[a-zA-Z0-9_-]{1,64}$/;
    const played = new WeakSet();

    function stop() {
        active = false;
        visitor = session = undefined;
        last = 0;
        campaign = external = receivedExternal = undefined;
        externalUntil = 0;
        recent = new WeakMap();
        document.removeEventListener('click', onClick, true);
        document.removeEventListener('playing', onPlaying, true);
        try { localStorage.removeItem(prefix); } catch (_) {}
        try { sessionStorage.removeItem(prefix); } catch (_) {}
    }

    // Contrato V3.4: catálogo cerrado de dimensiones; sin reintentos.
    const sections = new Set(['cabecera','footer','anuncio','planes','firma','cta','flotante','hero','contenido','general']);
    const actions = new Set(['vista','abrir_pagina','ver_planes','ir_a_firma','registro','abrir_app','whatsapp','solicitar_certificado','compartir_recurso','intento_video','reproduccion_video','abrir_faq','interaccion_anuncio','abrir_anuncio','cerrar_anuncio','descargar_recurso','solicitar_demo']);
    const pageCodes = new Set(Object.values({...cfg.pages, ...cfg.extraPages}));
    const elementPattern = /^(?:btn_demo_principal|el_(?:00[1-9]|0[1-9][0-9]|[1-9][0-9]{2,4}))$/;
    function dimensions(type, label, element, navigation = false) {
        if (!pageCodes.has(page)) return null;
        const action = type === 'view' ? 'vista' : navigation && label.startsWith('abrir_') && pageCodes.has(label.slice(6)) ? 'abrir_pagina' : label;
        if (!actions.has(action)) return null;
        let category = 'comercial';
        if (action === 'abrir_pagina') category = 'navegacion';
        else if (action === 'vista') category = page.startsWith('manual-') ? 'instructivo' : 'navegacion';
        else if (['intento_video','reproduccion_video'].includes(action)) category = 'video';
        else if (['compartir_recurso','descargar_recurso'].includes(action)) category = 'recurso';
        else if (action.includes('anuncio')) category = 'anuncio';
        else if (action === 'abrir_faq') category = 'faq';
        const result = {page, category, action};
        if (element) {
            const control = element.closest?.('[data-dv-id]') || element;
            const id = control.dataset?.dvId;
            const section = control.dataset?.dvSection;
            if (id !== undefined && !elementPattern.test(id)) return null;
            if (section !== undefined && !sections.has(section)) return null;
            if (id) result.element_id = id;
            if (section) result.section = section;
            // El contenido conserva su código en todos sus controles.
            const resource = element.closest?.('[data-dv-resource-id], [data-dv-resource-type]');
            if (resource && ['intento_video','reproduccion_video','compartir_recurso','abrir_faq','descargar_recurso'].includes(action)) {
                const rid = resource.dataset?.dvResourceId;
                const kind = resource.dataset?.dvResourceType;
                const types = ['video','faq','tutorial','documento','imagen','enlace','otro'];
                if (!types.includes(kind) || !new RegExp('^' + kind + '_[0-9]{4,5}$').test(rid || '')) return null;
                result.resource_id = rid;
                result.resource_type = kind;
            }
        }
        return result;
    }
    // Atribución por pestaña. Solo se invoca después del consentimiento.
    function restoreSession(now) {
        if (storageUnavailable) return;
        let prior;
        try { prior = JSON.parse(sessionStorage.getItem(prefix) || 'null'); }
        catch (_) { storageUnavailable = true; return; }
        if (!prior || !uuid.test(prior.session || '') || !Number.isFinite(prior.last) ||
            prior.last > now || now - prior.last >= timeout) {
            session = campaign = external = receivedExternal = undefined;
            last = externalUntil = 0;
            return;
        }
        session = prior.session;
        last = prior.last;
        campaign = uuid.test(prior.campaign || '') ? prior.campaign : undefined;
        receivedExternal = uuid.test(prior.receivedExternal || '') ? prior.receivedExternal : undefined;
        externalUntil = Number.isFinite(prior.externalUntil) ? prior.externalUntil : 0;
        external = uuid.test(prior.external || '') && externalUntil > now &&
            externalUntil <= now + timeout ? prior.external : undefined;
    }

    function saveSession() {
        try { sessionStorage.setItem(prefix, JSON.stringify({
            session, last, campaign, external, externalUntil, receivedExternal
        })); } catch (_) { storageUnavailable = true; }
    }

    function receiveAttribution(now) {
        // No leer UTM ni otros parámetros. Rechazar valores repetidos ambiguos.
        const params = new URLSearchParams(location.search || '');
        const read = name => {
            const values = params.getAll(name);
            return values.length === 1 && uuid.test(values[0]) ? values[0] : undefined;
        };
        const incomingCampaign = read('dv_campaign');
        const incomingExternal = read('dv_ref');
        const changedCampaign = incomingCampaign && incomingCampaign !== campaign;
        const changedExternal = incomingExternal && incomingExternal !== receivedExternal;
        if (changedCampaign || changedExternal) {
            session = crypto.randomUUID();
            last = now;
            campaign = incomingCampaign;
            // Una referencia idéntica conserva su vencimiento original.
            if (changedExternal) {
                externalUntil = now + timeout;
                receivedExternal = incomingExternal;
            }
            external = incomingExternal && externalUntil > now ? incomingExternal : undefined;
            if (!incomingExternal) { externalUntil = 0; receivedExternal = undefined; }
            saveSession();
        }
    }

    async function send(type, label, extended = false, element = null, navigation = false) {
        if (!active || !cfg.transportEnabled || (extended && !cfg.extendedEnabled) ||
            (extraPage && !cfg.extraViewsEnabled) ||
            !['view', 'click'].includes(type) || !labelPattern.test(label)) return;
        const now = Date.now();
        const meta = cfg.extendedEnabled ? dimensions(type, label, element, navigation) : {};
        if (!meta) return;
        const signature = type + ':' + label + ':' + (meta.element_id || '');
        if (element) {
            const prior = recent.get(element) || new Map();
            if (prior.has(signature) && now - prior.get(signature) < 800) return;
            prior.set(signature, now);
            recent.set(element, prior);
        }
        restoreSession(now);
        if (!session || now - last >= timeout) {
            session = crypto.randomUUID();
            campaign = external = receivedExternal = undefined;
            externalUntil = 0;
        }
        if (externalUntil <= now) external = undefined;
        last = now;
        saveSession();
        if (cfg.extendedEnabled) {
            if (campaign) meta.campaign_id = campaign;
            if (external) meta.external_ref = external;
        }
        const device = innerWidth < 768 ? 'Móvil' : innerWidth < 1024 ? 'Tablet' : 'PC';
        const body = JSON.stringify({key: cfg.key, consent: true, type, label, device,
            event: crypto.randomUUID(), visitor, session, ...meta});
        if (new TextEncoder().encode(body).byteLength > 2048) return;
        try {
            const response = await fetch(cfg.endpoint, {method:'POST', body,
                headers: {'Content-Type':'text/plain;charset=UTF-8'},
                credentials:'omit', referrerPolicy:'no-referrer', keepalive:true});
            // Un rechazo HTTP no es una excepción de fetch. No acumular ni reenviar.
            if (!response.ok || response.status !== 204) return false;
            return true;
        } catch (_) { return false; }
    }

    function onClick(event) {
        if (!active || !event.isTrusted) return;
        const el = event.target.closest?.('a[href], button, summary');
        if (!el) return;
        // La identidad del elemento solo se usa localmente para deduplicar.
        let label, extended = false, navigation = false;
        // Priorizar los controles de compartir sobre los destinos comerciales.
        // Los contenedores se reconocen sin leer texto ni parámetros de URL.
        if (el.matches('.resource-share button, .resource-whatsapp') ||
            ((el.matches('a[href]') || el.matches('button')) &&
                el.closest('.resource-share, .article-share, .v8-2-blog-share'))) {
            label = 'compartir_recurso'; extended = true;
        } else if (el.matches('.video-play-button')) {
            label = 'intento_video'; extended = true;
        } else if (el.matches('summary') && el.closest('details[data-v8-faq-item]')) {
            if (el.closest('details').open) return;
            label = 'abrir_faq'; extended = true;
        } else if (el.matches('#announcement-bell, #announcement-close') || el.closest('.announcement')) {
            label = el.matches('#announcement-bell') ? 'abrir_anuncio' : el.matches('#announcement-close') ? 'cerrar_anuncio' : 'interaccion_anuncio'; extended = true;
        } else if (el.matches('a[href]')) {
            let url;
            try { url = new URL(el.href); } catch (_) { return; }
            if (url.protocol !== 'https:') return;
            if (el.hasAttribute('download') || (url.origin === location.origin && /\.(pdf|zip|docx|xlsx)$/i.test(url.pathname))) {
                label = 'descargar_recurso'; extended = true;
            } else if (url.origin === location.origin) {
                if (url.hash === '#planes') label = 'ver_planes';
                else if (url.hash === '#firma') label = 'ir_a_firma';
                else if (cfg.pages[url.pathname]) {
                    label = 'abrir_' + cfg.pages[url.pathname]; navigation = true;
                }
                else if (cfg.extraPages[url.pathname]) { label = 'abrir_' + cfg.extraPages[url.pathname]; extended = true; navigation = true; }
            } else if (url.hostname === 'app.signed365.com') {
                label = url.pathname === '/registro' ? 'registro' : 'abrir_app';
            } else if (url.hostname === 'wa.me') {
                label = 'whatsapp';
                if ((el.closest('#solicitar-demo') || el.dataset?.dvId === 'btn_demo_principal') && cfg.extendedEnabled) { label = 'solicitar_demo'; extended = true; }
            } else if (url.hostname === 's.ia365.pro' && url.pathname === '/dfl365') {
                label = 'solicitar_certificado';
            }
        }
        if (label) send('click', label, extended, el, navigation);
    }

    function onPlaying(event) {
        const el = event.target;
        if (el.tagName !== 'VIDEO' || played.has(el)) return;
        played.add(el);
        const control = el.closest?.('.video-player')?.querySelector('.video-play-button') || el.closest?.('[data-video-source]') || el;
        send('click', 'reproduccion_video', true, control);
    }

    window.Signed365DvConsent = function (allowed) {
        if (allowed !== true) return stop();
        if (active || (extraPage && !cfg.extraViewsEnabled) || !cfg.transportEnabled || !window.crypto?.randomUUID || !window.fetch) return;
        visitor = crypto.randomUUID();
        try {
            const stored = JSON.parse(localStorage.getItem(prefix) || 'null');
            if (stored?.until > Date.now() && /^[0-9a-f-]{36}$/i.test(stored.visitor)) visitor = stored.visitor;
            else localStorage.setItem(prefix, JSON.stringify({visitor, until:Date.now()+7776000000}));
        } catch (_) {}
        const now = Date.now();
        restoreSession(now);
        if (cfg.extendedEnabled) receiveAttribution(now);
        active = true;
        document.addEventListener('click', onClick, true);
        document.addEventListener('playing', onPlaying, true);
        if (!viewed && (cfg.pages[location.pathname] || cfg.extraViewsEnabled)) {
            send('view', page);
            viewed = true;
        }
    };

    window.addEventListener('storage', event => {
        if (event.key === null || (event.key === prefix && !event.newValue)) stop();
        if (event.key === window.SIGNED365_COOKIES_CONFIG?.storageKey) {
            let saved;
            try { saved = JSON.parse(event.newValue); } catch (_) {}
            if (saved?.version !== window.SIGNED365_COOKIES_CONFIG.version ||
                saved?.preferences?.analytics !== true) stop();
        }
    });
    // Restauración desde la caché de navegación: comprobar revocaciones.
    window.addEventListener('pageshow', event => {
        if (!event.persisted) return;
        let saved;
        try { saved = JSON.parse(localStorage.getItem(window.SIGNED365_COOKIES_CONFIG.storageKey)); } catch (_) {}
        if (saved?.version !== window.SIGNED365_COOKIES_CONFIG.version ||
            saved?.preferences?.analytics !== true) stop();
    });
})();
