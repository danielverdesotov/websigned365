/* Ajuste de tipografía relativo a la preferencia del navegador. */
(() => {
    const key = 'sig-guide-font';
    let scale = 100;
    try { scale = Number(localStorage.getItem(key)) || 100; } catch (_) {}
    function apply(value) {
        scale = Math.min(150, Math.max(90, value));
        document.documentElement.style.fontSize = `${scale}%`;
        document.querySelector('#font-down').disabled = scale <= 90;
        document.querySelector('#font-up').disabled = scale >= 150;
        try { localStorage.setItem(key, String(scale)); } catch (_) {}
    }
    document.querySelector('#font-down').addEventListener('click', () => apply(scale - 10));
    document.querySelector('#font-up').addEventListener('click', () => apply(scale + 10));
    document.querySelector('#font-reset').addEventListener('click', () => apply(100));
    apply(scale);
})();
