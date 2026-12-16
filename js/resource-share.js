/* SIGNED365 V10-4.4 | Compartir guías individuales */
(() => {
    'use strict';

    // 01. Generar controles a partir de cada tarjeta existente.
    document.querySelectorAll('article[id]').forEach(card => {
        if (!card.querySelector('[data-video-src]') || card.querySelector('.resource-share')) return;
        const title = card.querySelector('h2, h3')?.textContent.trim() || 'Guía SIGNED365';
        const url = new URL(location.href);
        url.search = '';
        url.hash = card.id;
        const group = document.createElement('div');
        group.className = 'resource-share';
        group.innerHTML = `
            <span>Compartir:</span>
            <a class="resource-whatsapp" data-dv-id="el_277" data-dv-section="contenido" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-12 7l-4 1 1-4a8 8 0 1 1 15-4Z"/><path d="M9 8c-2 2 3 7 5 6l1-2-2-1-1 1-2-2 1-1-1-2Z"/></svg>
                WhatsApp
            </a>
            <button type="button" data-dv-id="el_278" data-dv-section="contenido">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-2 2M14 11a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l2-2"/></svg>
                Copiar enlace
            </button>
            <span class="resource-share-status" role="status"></span>`;
        // Los códigos explícitos se asignan en la tarjeta, nunca por posición.
        if (card.dataset?.dvShareWhatsapp) group.querySelector('a').dataset.dvId = card.dataset.dvShareWhatsapp;
        if (card.dataset?.dvShareCopy) group.querySelector('button').dataset.dvId = card.dataset.dvShareCopy;
        group.querySelector('a').href = 'https://wa.me/?text=' + encodeURIComponent(title + '\n' + url.href);
        const status = group.querySelector('[role="status"]');
        group.querySelector('button').addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(url.href);
                status.textContent = 'Enlace copiado.';
            } catch (_) {
                window.prompt('Copia el enlace del recurso:', url.href);
            }
        });
        card.append(group);
    });

    // 02. Enlace directo: ubicar la guía sin iniciar el video.
    function revealGuide() {
        const id = location.hash.slice(1);
        if (!id) return;
        const card = document.getElementById(id);
        if (!card?.matches('article[id]') || !card.querySelector('[data-video-src]')) return;
        card.scrollIntoView({ block: 'start' });
    }
    window.addEventListener('hashchange', revealGuide);
    if (document.readyState === 'complete') revealGuide();
    else window.addEventListener('load', revealGuide, { once: true });
})();
