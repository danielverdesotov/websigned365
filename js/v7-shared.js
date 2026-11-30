/* SIGNED365 · EVOLUTION V8-3.5 | Navegación y tema compartidos. */
(() => {
    'use strict';
    const root = document.documentElement;
    const nav = document.querySelector('#main-nav');
    const menu = document.querySelector('.menu-toggle');
    const theme = document.querySelector('#theme');

    // 01. Tema persistente, sin controladores duplicados.
    try { root.classList.toggle('dark', localStorage.getItem('signed365-theme') === 'dark'); } catch (_) {}
    theme?.addEventListener('click', () => {
        const dark = root.classList.toggle('dark');
        try { localStorage.setItem('signed365-theme', dark ? 'dark' : 'light'); } catch (_) {}
        theme.setAttribute('aria-pressed', String(dark));
    });
    theme?.setAttribute('aria-pressed', String(root.classList.contains('dark')));

    /* ========================================================
       02. NAVEGACIÓN RESPONSIVE | V8-3.5
       Control independiente de todos los submenús.
       ======================================================== */

    if (nav && menu) {

        /* 02.1. Referencias y punto de cambio responsive */
        const mobile = matchMedia('(max-width: 1279px), (hover: none) and (pointer: coarse)');
        const dropdowns = Array.from(nav.querySelectorAll('.nav-dropdown'));

        /* 02.2. Actualizar estado visual y accesibilidad */
        function setExpanded(dropdown, expanded) {
            dropdown.classList.toggle('is-expanded', expanded);
            dropdown.querySelector('.nav-dropdown-toggle')?.setAttribute(
                'aria-expanded', String(expanded)
            );
        }

        function closeDropdowns(except = null) {
            dropdowns.forEach(dropdown => {
                if (dropdown !== except) {
                    setExpanded(dropdown, false);
                }
            });
        }

        function setMenu(open) {
            nav.classList.toggle('open', open);
            menu.setAttribute('aria-expanded', String(open));
            menu.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
            if (!open) {
                closeDropdowns();
            }
        }

        /* 02.3. Apertura y cierre del menú hamburguesa */
        menu.addEventListener('click', () => {
            setMenu(!nav.classList.contains('open'));
        });

        /* 02.4. Control de cada submenú, sin duplicar eventos */
        dropdowns.forEach(dropdown => {
            const toggle = dropdown.querySelector('.nav-dropdown-toggle');
            if (!toggle) return;

            toggle.addEventListener('click', () => {
                const expanded = !dropdown.classList.contains('is-expanded');
                closeDropdowns(dropdown);
                setExpanded(dropdown, expanded);
            });

            dropdown.addEventListener('keydown', event => {
                if (event.key === 'Escape') {
                    event.stopPropagation();
                    setExpanded(dropdown, false);
                    toggle.focus();
                }
            });
        });

        /* 02.5. Cerrar al navegar, pulsar fuera o usar Escape */
        nav.querySelectorAll('a[href]').forEach(link => {
            link.addEventListener('click', () => setMenu(false));
        });

        document.addEventListener('click', event => {
            if (!nav.contains(event.target) && !menu.contains(event.target)) {
                setMenu(false);
            } else {
                dropdowns.forEach(dropdown => {
                    if (!dropdown.contains(event.target)) {
                        setExpanded(dropdown, false);
                    }
                });
            }
        });

        nav.addEventListener('keydown', event => {
            if (event.key === 'Escape' && mobile.matches) {
                setMenu(false);
                menu.focus();
            }
        });

        /* 02.6. Restablecer el estado al cambiar de resolución */
        mobile.addEventListener('change', () => setMenu(false));
    }

    // 03. Animaciones accesibles.
    const elements = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const observer = new IntersectionObserver(entries => entries.forEach(entry => {
            if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
        }), {threshold: .09});
        elements.forEach(el => observer.observe(el));
    } else elements.forEach(el => el.classList.add('visible'));

    // 04. Accesibilidad.
    const toast = document.querySelector('#toast');
    let fontStep = 0;
    document.querySelector('#accessibility')?.addEventListener('click', () => {
        fontStep = (fontStep + 1) % 3;
        root.style.fontSize = `${100 + fontStep * 10}%`;
        if (toast) {
            toast.textContent = fontStep ? `Tamaño de texto: ${100 + fontStep * 10}%` : 'Tamaño de texto restablecido';
            toast.style.display = 'block';
            clearTimeout(window.signed365ToastTimer);
            window.signed365ToastTimer = setTimeout(() => toast.style.display = 'none', 3500);
        }
    });
    const year = document.querySelector('#year');
    if (year) year.textContent = String(new Date().getFullYear());
})();
