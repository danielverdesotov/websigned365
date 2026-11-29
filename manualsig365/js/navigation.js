/* Navegación móvil y recuperación del último paso consultado. */
(() => {
    const menu = document.querySelector('#menu');
    const sidebar = document.querySelector('#sidebar');
    const mobile = window.matchMedia('(max-width: 850px)');
    function sync() {
        const open = mobile.matches ? sidebar.classList.contains('open') : !document.body.classList.contains('menu-collapsed');
        menu.setAttribute('aria-expanded', String(open));
    }
    function close() {
        if (mobile.matches) sidebar.classList.remove('open');
        sync();
    }
    menu.addEventListener('click', () => {
        if (mobile.matches) sidebar.classList.toggle('open');
        else document.body.classList.toggle('menu-collapsed');
        sync();
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && mobile.matches) { close(); menu.focus(); }
    });
    document.querySelector('main').addEventListener('click', close);
    mobile.addEventListener('change', close);
    sync();
    // La fase actual se puede plegar sin recargar la página.
    const phaseToggle = document.querySelector('[aria-controls="active-substeps"]');
    if (phaseToggle) {
        const substeps = document.getElementById('active-substeps');
        phaseToggle.addEventListener('click', () => {
            substeps.hidden = !substeps.hidden;
            phaseToggle.setAttribute('aria-expanded', String(!substeps.hidden));
        });
    }
    const resume = document.querySelector('#resume');
    if (resume) {
        try {
            const saved = localStorage.getItem('sig-guide-last');
            if (saved && /^(fase-[123]|autorizacion-sri)\.html#paso-\d+$/.test(saved)) resume.href = saved;
        } catch (_) {}
    }
})();
