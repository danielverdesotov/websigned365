/* SIGNED365 · V10-1 | Página interna de información legal. */
(() => {
    'use strict';

    // 01. Referencias.
    const source = window.Signed365Legal;
    const tabs = document.getElementById('legal-page-tabs');
    const panel = document.getElementById('legal-page-content');
    if (!source || !tabs || !panel) return;

    document.getElementById('legal-page-subtitle').textContent = source.subtitle;
    document.getElementById('legal-page-date').textContent = source.updated;

    // 02. Generar categorías desde la fuente compartida.
    const keys = Object.keys(source.categories);
    keys.forEach(key => {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.category = key;
        button.textContent = source.categories[key].label;
        button.addEventListener('click', () => {
            if (location.hash !== '#' + key) location.hash = key;
            else select(key);
        });
        tabs.append(button);
    });

    // 03. Selección y enlaces directos.
    function select(key) {
        if (!keys.includes(key)) key = keys[0];
        tabs.querySelectorAll('button').forEach(button => {
            const active = button.dataset.category === key;
            button.classList.toggle('is-active', active);
            button.setAttribute('aria-pressed', String(active));
        });
        source.render(panel, key, 'h2');
    }

    function fromHash() {
        select(location.hash.slice(1));
    }

    window.addEventListener('hashchange', fromHash);
    fromHash();
})();
