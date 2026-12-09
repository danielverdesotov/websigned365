/* SIGNED365 · V10-1 | Fuente única de información legal. */
(() => {
    'use strict';

    // 01. Metadatos compartidos.
    const updated = '.:: Última actualización 20 de febrero de 2025 ::.';
    const subtitle = 'Documentos de referencia · Contenido pendiente de aprobación';

    // 02. Categorías, textos y enlaces.
    const legalTexts = {

        // 04.2.1. Uso de Cookies.
        cookies: {
            label: 'Uso de Cookies',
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
            label: 'Protección de Datos',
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
            label: 'Términos & Condiciones',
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
            label: 'Promociones & Beneficios',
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
            label: 'Tratamiento de Datos Personales',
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
    function showLegalContent(legalBody, category, headingTag = 'h3') {
        if (!legalBody || !Object.prototype.hasOwnProperty.call(legalTexts, category)) {
            return;
        }

        const content = legalTexts[category];
        legalBody.replaceChildren();

        const heading = document.createElement(headingTag);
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


    // 03. Interfaz compartida.
    window.Signed365Legal = { categories: legalTexts, updated, subtitle, render: showLegalContent };
})();
