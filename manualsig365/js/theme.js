/* Preferencia visual local; no se registran datos personales. */
(() => {
    const button = document.querySelector('#theme');
    const logo = document.querySelector('#top-logo');
    function apply(theme) {
        document.documentElement.dataset.bsTheme = theme;
        logo.src = `assets/logos/logo-${theme === 'dark' ? 'blanco' : 'color'}.png`;
        const label = theme === 'dark' ? 'Activar tema claro' : 'Activar tema oscuro';
        button.innerHTML = `<i class="bi bi-${theme === 'dark' ? 'sun' : 'moon-stars'}" aria-hidden="true"></i>`;
        button.setAttribute('aria-label', label);
        button.title = label;
    }
    let theme = 'light';
    try { theme = localStorage.getItem('sig-guide-theme') === 'dark' ? 'dark' : 'light'; } catch (_) {}
    apply(theme);
    button.addEventListener('click', () => {
        theme = theme === 'dark' ? 'light' : 'dark';
        apply(theme);
        try { localStorage.setItem('sig-guide-theme', theme); } catch (_) {}
    });
})();
