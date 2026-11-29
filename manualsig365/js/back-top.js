/* Volver al inicio respetando la preferencia de movimiento reducido. */
(() => {
    const button = document.getElementById('back-top');
    if (!button) return;
    const sync = () => { button.hidden = window.scrollY < 160; };
    window.addEventListener('scroll', sync, { passive: true });
    button.addEventListener('click', () => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
    });
    sync();
})();
