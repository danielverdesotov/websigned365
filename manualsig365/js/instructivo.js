/* Modo guiado, lectura y revisión local de instrucciones. */
(() => {
    const articles = Array.from(document.querySelectorAll('.step'));
    if (!articles.length) return;
    const page = document.body.dataset.page;
    const mode = document.querySelector('#mode');
    const prev = document.querySelector('#prev');
    const next = document.querySelector('#next');
    const links = Array.from(document.querySelectorAll('[data-step]'));
    const sideLinks = Array.from(document.querySelectorAll('[data-side-step]'));
    let reading = false;
    let current = Math.max(0, articles.findIndex(article => '#' + article.id === location.hash));
    function render(focus = false) {
        articles.forEach((article, index) => { article.hidden = !reading && index !== current; });
        links.forEach((link, index) => {
            if (index === current) link.setAttribute('aria-current', 'step');
            else link.removeAttribute('aria-current');
        });
        sideLinks.forEach(link => {
            if (Number(link.dataset.sideStep) === current) link.setAttribute('aria-current', 'step');
            else link.removeAttribute('aria-current');
        });
        const finish = document.querySelector('#phase-finish');
        if (finish) finish.hidden = !reading && current !== articles.length - 1;
        document.querySelector('#progress').value = current + 1;
        document.querySelector('#status').textContent = `Paso ${current + 1} de ${articles.length} · Avance de lectura`;
        prev.disabled = current === 0;
        next.disabled = current === articles.length - 1;
        document.querySelector('#pager').hidden = reading;
        mode.innerHTML = reading ? '<i class="bi bi-signpost-split" aria-hidden="true"></i> Modo guiado' : '<i class="bi bi-book" aria-hidden="true"></i> Modo lectura';
        if (page !== 'ayuda') {
            try { localStorage.setItem('sig-guide-last', `${page}.html#${articles[current].id}`); } catch (_) {}
        }
        if (focus) articles[current].querySelector('h2').focus();
    }
    function go(index) {
        current = Math.max(0, Math.min(articles.length - 1, index));
        history.replaceState(null, '', '#' + articles[current].id);
        render(true);
    }
    prev.addEventListener('click', () => go(current - 1));
    next.addEventListener('click', () => go(current + 1));
    mode.addEventListener('click', () => { reading = !reading; render(); });
    links.forEach(link => link.addEventListener('click', event => {
        event.preventDefault();
        go(Number(link.dataset.step));
    }));
    sideLinks.forEach(link => link.addEventListener('click', event => {
        event.preventDefault();
        go(Number(link.dataset.sideStep));
        document.querySelector('#sidebar').classList.remove('open');
        if (window.matchMedia('(max-width: 850px)').matches) document.querySelector('#menu').setAttribute('aria-expanded', 'false');
    }));
    document.querySelector('#print').addEventListener('click', () => window.print());
    document.querySelectorAll('[data-check]').forEach(check => {
        const key = `sig-guide-${page}-${check.dataset.check}`;
        try { check.checked = localStorage.getItem(key) === '1'; } catch (_) {}
        check.addEventListener('change', () => {
            try { localStorage.setItem(key, check.checked ? '1' : '0'); } catch (_) {}
        });
    });
    render();
})();
