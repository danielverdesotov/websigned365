/* ==========================================================
   SIGNED365 · EVOLUTION V4 | Componentes interactivos
   ========================================================== */
(() => {
    'use strict';

    /* ======================================================
       01. SLIDER DE PORTADA
       ====================================================== */

    // 01. Slider de portada: transición cada 3 segundos.
    const slides = [...document.querySelectorAll('.hero-slide')];
    const dots = [...document.querySelectorAll('.slider-indicators button')];
    let currentSlide = 0;

    // 01.1. Mostrar diapositiva.
    function showSlide(index) {
        currentSlide = index;
        slides.forEach((slide, i) => {
            slide.classList.toggle('is-active', i === index);
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('is-active', i === index);
            if (i === index) {
                dot.setAttribute('aria-current', 'true');
            } else {
                dot.removeAttribute('aria-current');
            }
        });
    }

    // 01.2. Navegación manual.
    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            showSlide(i);
        });
    });

    // 01.3. Transición automática.
    if (
        slides.length > 1 &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
        window.setInterval(() => {
            if (!document.hidden) {
                showSlide((currentSlide + 1) % slides.length);
            }
        }, 3000);
    }

    /* ======================================================
       02. REQUISITOS POR TIPO DE SOLICITANTE
       ====================================================== */

    // 02. Requisitos por tipo de solicitante.
    const requirementTabs = [...document.querySelectorAll('.requirements-tabs [role="tab"]')];
    // 02.1. Eventos de clic y teclado.
    requirementTabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            activateRequirement(index);
        });
        tab.addEventListener('keydown', (event) => {
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
                return;
            }
            event.preventDefault();
            const next = (
                index +
                (event.key === 'ArrowRight' ? 1 : -1) +
                requirementTabs.length
            ) % requirementTabs.length;
            activateRequirement(next);
            requirementTabs[next].focus();
        });
    });

    // 02.2. Actualizar pestañas y paneles.
    function activateRequirement(index) {
        requirementTabs.forEach((tab, i) => {
            const selected = i === index;
            tab.classList.toggle('is-active', selected);
            tab.setAttribute('aria-selected', String(selected));
            tab.tabIndex = selected ? 0 : -1;
            const panel = document.getElementById(tab.getAttribute('aria-controls'));

            if (panel) {
                panel.hidden = !selected;
            }
        });
    }

    /* ======================================================
       03. TEMPORIZADOR SIGNED DAY
       ====================================================== */

    // 03. Temporizador: fecha y hora de Ecuador continental (UTC−5).
    // Ecuador continental no aplica horario de verano.
    const signedDay = document.getElementById('signed-day');
    const hours = document.getElementById('sd-hours');
    const minutes = document.getElementById('sd-minutes');
    const seconds = document.getElementById('sd-seconds');
    // 03.1. Configuración de zona horaria.
    const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Guayaquil',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23',
        weekday: 'short'
    });

    // 03.2. Actualizar contador.
    function updateSignedDay() {
        if (!signedDay) {
            return;
        }
        const parts = Object.fromEntries(
            formatter.formatToParts(new Date()).map(part => [part.type, part.value])
        );
        const isThursday = parts.weekday === 'Thu';
        signedDay.hidden = !isThursday;
        if (!isThursday || !hours || !minutes || !seconds) {
            return;
        }
        const remaining = 86400 - (
            Number(parts.hour) * 3600 +
            Number(parts.minute) * 60 +
            Number(parts.second)
        );
        hours.textContent = String(Math.floor(remaining / 3600)).padStart(2, '0');
        minutes.textContent = String(Math.floor((remaining % 3600) / 60)).padStart(2, '0');
        seconds.textContent = String(remaining % 60).padStart(2, '0');
    }
    // 03.3. Inicializar únicamente si existe el contador.
    if (signedDay) {
        updateSignedDay();
        window.setInterval(updateSignedDay, 1000);
        document.addEventListener('visibilitychange', updateSignedDay);
    }

    /* ======================================================
       04. MODAL LEGAL
       ====================================================== */

    // 04. Modal legal: contenido demostrativo en cinco categorías.
    // 04.1. Referencias del modal.
    const legal = document.getElementById('legal-modal');
    const legalBody = document.getElementById('legal-body');
    const legalOpen = document.getElementById('legal-open');

    // 04.2. Contenido centralizado en legal-content.js.
    const legalContent = window.Signed365Legal;

    if (legal && legalContent) {
        const tabs = legal.querySelector('.legal-tabs');
        if (tabs) {
            tabs.replaceChildren();
            Object.entries(legalContent.categories).forEach(([key, content], index) => {
                const button = document.createElement('button');
                button.type = 'button';
                button.dataset.legal = key;
                button.setAttribute('role', 'tab');
                button.setAttribute('aria-selected', String(index === 0));
                button.classList.toggle('is-active', index === 0);
                button.textContent = content.label;
                tabs.append(button);
            });
        }
        const date = legal.querySelector('.legal-footer small');
        if (date) date.textContent = legalContent.updated;
        const subtitle = legal.querySelector('.legal-header p');
        if (subtitle) subtitle.textContent = legalContent.subtitle;
    }

    // 04.3. Mostrar la categoría desde la fuente compartida.
    function showLegalContent(category) {
        legalContent?.render(legalBody, category);
    }

    const legalTabs = [...(legal?.querySelectorAll('[data-legal]') || [])];

    // 04.5. Seleccionar categoría legal.
    function activateLegalTab(selectedTab) {
        legalTabs.forEach(item => {
            const active = item === selectedTab;
            item.classList.toggle('is-active', active);
            item.setAttribute('aria-selected', String(active));
        });

        showLegalContent(selectedTab.dataset.legal);
    }

    // 04.6. Apertura, cierre y navegación del modal.
    if (legal && legalOpen && legalBody) {
        legalOpen.addEventListener('click', () => {
            if (typeof legal.showModal !== 'function' || legal.open) {
                return;
            }

            // Cargar la categoría activa desde la configuración central.
            const activeTab = legalTabs.find(tab =>
                tab.classList.contains('is-active')
            ) || legalTabs[0];

            if (activeTab) {
                activateLegalTab(activeTab);
            }

            legal.showModal();
        });

        ['legal-close', 'legal-dismiss'].forEach(id => {
            document.getElementById(id)?.addEventListener('click', () => {
                legal.close();
            });
        });

        legal.addEventListener('click', event => {
            if (event.target === legal) {
                legal.close();
            }
        });

        legalTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                activateLegalTab(tab);
            });
        });
    }
})();
