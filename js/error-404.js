/* Tema local de la página de error; sin analítica ni lectura de URL. */
(() => {
    'use strict';
    const root = document.documentElement;
    const button = document.getElementById('error-theme');
    const preference = window.matchMedia('(prefers-color-scheme: dark)');
    function apply(dark) {
        root.classList.toggle('dark', dark);
        button.setAttribute('aria-pressed', String(dark));
    }
    let saved;
    try { saved = localStorage.getItem('signed365-theme'); } catch (_) {}
    apply(saved === 'dark' || (saved !== 'light' && preference.matches));
    button.addEventListener('click', () => {
        const dark = !root.classList.contains('dark');
        apply(dark);
        try { localStorage.setItem('signed365-theme', dark ? 'dark' : 'light'); } catch (_) {}
    });
})();
