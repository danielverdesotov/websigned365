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
    const legalTabs = [...document.querySelectorAll('[data-legal]')];

    /* ------------------------------------------------------
       04.2. CONFIGURACIÓN DE CONTENIDOS Y ENLACES
       title: título de la categoría.
       text: descripción del documento.
       url: dirección completa HTTP o HTTPS. Vacía = sin botón.
       buttonText: etiqueta del botón de enlace externo.
       ------------------------------------------------------ */
    const legalTexts = {

        // 04.2.1. Uso de Cookies.
        cookies: {
            title: 'Uso de Cookies',
            text: 'Revisa cómo DFL utiliza las cookies y tecnologías similares en este sitio web.',
            // Texto complementario existente en el HTML de V8-3.6.
            details: [
                'La presente Política de Cookies informa a los usuarios sobre el uso de cookies y tecnologías similares empleadas por CORPORACIÓN DFL en sus sitios web y plataformas digitales, con el propósito de mejorar la experiencia de navegación, optimizar el funcionamiento de los servicios y obtener información estadística sobre su utilización.'
            ],
            // Enlace existente en el HTML de la versión V8-3.6.
            url: 'https://www.corporaciondfl.com/es/sgsi/iso27701_politica_de_cookies.pdf',
            buttonText: 'Leer más'
        },

        // 04.2.2. Protección de Datos.
        datos: {
            title: 'Política de Privacidad',
            text: 'Infórmate sobre como la empresa protege y trata los datos personales.',
            // Texto complementario.
            details: [
                'En CORPORACIÓN DFL estamos comprometidos con la protección de la privacidad y el tratamiento responsable de los datos personales de nuestros clientes, usuarios, proveedores, colaboradores y demás titulares de datos personales.',
            ],
            url: 'https://www.corporaciondfl.com/es/sgsi/R1402_iso27701_politica_de_privacidad.pdf',
            buttonText: 'Leer más'
        },

        // 04.2.3. Términos & Condiciones.
        terminos: {
            title: 'Términos & Ejercicio de Derechos',
            text: 'Puedes ejercer tus derechos de acceso, rectificación, actualización, eliminación, oposición y portabilidad de tus datos personales, conforme a la LOPDP del Ecuador.',
            // Texto complementario.
            details: [
                'Sugerencias: Comparte tus ideas y propuestas para mejorar nuestros productos, plataformas, procesos y experiencia de servicio.',
                'Quejas y reclamos: Comunícanos cualquier inconformidad relacionada con nuestros servicios, atención o experiencia como cliente o usuario.', 
                'Tu experiencia es importante para nosotros.',
                'Puedes compartir tus comentarios sobre nuestras soluciones tecnológicas, entre ellas Signed365 y nuestros servicios de firma electrónica, validación biométrica, calificación crediticia, así como cualquier otro servicio proporcionado por Corporación DFL.',
                'Escríbenos a: atencioncliente@corporaciondfl.com'
            ],
            url: '',
            buttonText: 'Leer más'
        },

        // 04.2.4. Promociones & Beneficios.
        promos: {
            title: 'Promociones & Beneficios',
            text: 'La aceptación de todas las políticas se aplican a la empresa matriz y a todas sus marcas relacionadas.',
            // Texto complementario.
            details: [
                'Libre y voluntariamente con pleno conocimiento de las causas y efectos, manifiesto que acepto y autorizo por medio de la presente a Corporación DFL Desarrollo y Asesoría Empresarial Cía. Ltda., su matriz, filiales, subsidiarias, afiliadas, controladas, vinculadas y relacionadas en general, así como a proveedores y contratistas de las mismas, para que almacenen dentro o fuera del país, accedan, empleen, utilicen y verifiquen datos personales que han sido suministrados voluntariamente.',
                'Esta autorización comprende uso de datos personales para fines estadísticos, comerciales, informativos, seguimiento al producto, mercadeo, notificación y contacto al cliente para campaña de seguridad, satisfacción, mercadeo relacional y/o similares, así como el ofrecimiento de planes comerciales, financieros para la adquisición de productos y/o servicios de DFL o sus marcas relacionadas, respetando la privacidad y confidencialidad establecida por la normativa ecuatoriana.', 
                'Certifico que la información suministrada es clara, suficiente y veraz por lo que no podré solicitar rembolso ni devolución de dinero alguno ya que al enviar el presente formulario doy por aceptado el inicio de mi proceso de solicitud y además estoy de acuerdo con todos los gastos operativos que la empresa incurra para la satisfacción de mi necesidad.',
                'En caso fortuito por cualquier circunstancia exista una orden oficial de devolución, estoy de acuerdo con el descuento correspondiente de los gastos administrativos que esta acción implique.'
            ],
            url: '',
            buttonText: 'Leer más'
        },

        // 04.2.5. Tratamiento de Datos Personales.
        tratamiento: {
            title: 'Política de Seguridad de la Información',
            text: 'Conoce los lineamientos sobre como protegemos la información en Corporación DFL.',
            // Texto complementario.
            details: [
                'CORPORACIÓN DFL mantiene un compromiso permanente con la protección de la información administrada en sus procesos, productos y servicios, implementando controles orientados a preservar la confidencialidad, integridad, disponibilidad y autenticidad de la información',
            ],
            url: 'https://www.corporaciondfl.com/es/sgsi/iso27001_politica_seguridad_partes_interesadas.pdf',
            buttonText: 'Leer más'
        }
    };

    // 04.3. Validar direcciones externas.
    function validateLegalUrl(value) {
        if (typeof value !== 'string' || !value.trim()) {
            return null;
        }

        try {
            const url = new URL(value.trim());

            if (url.protocol === 'https:' || url.protocol === 'http:') {
                return url.href;
            }
        } catch (error) {
            return null;
        }

        return null;
    }

    // 04.4. Mostrar contenido y botón de la categoría.
    function showLegalContent(category) {
        if (!legalBody || !Object.prototype.hasOwnProperty.call(legalTexts, category)) {
            return;
        }

        const content = legalTexts[category];
        legalBody.replaceChildren();

        const heading = document.createElement('h3');
        heading.textContent = content.title;

        const paragraph = document.createElement('p');
        paragraph.textContent = content.text;

        legalBody.append(heading, paragraph);

        // Mostrar párrafos complementarios cuando estén configurados.
        if (Array.isArray(content.details)) {
            content.details.forEach(text => {
                const detail = document.createElement('p');
                detail.textContent = text;
                legalBody.appendChild(detail);
            });
        }

        // 04.4.1. Crear enlace con apariencia de botón.
        const externalUrl = validateLegalUrl(content.url);

        if (externalUrl) {
            const actions = document.createElement('div');
            actions.className = 'legal-actions';

            const link = document.createElement('a');
            link.className = 'legal-more-button';
            link.href = externalUrl;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.textContent = content.buttonText || 'Ver más';
            link.setAttribute(
                'aria-label',
                `${link.textContent}: ${content.title} (abre en una nueva pestaña)`
            );

            actions.appendChild(link);
            legalBody.appendChild(actions);
        }
    }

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
