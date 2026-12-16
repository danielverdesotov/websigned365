/* SIGNED365 V8-3.6 | 01. Footer compartido.
   Editar el HTML de esta plantilla para todas las páginas. */
(() => {
    'use strict';
    const mount = document.getElementById('footer-mount');
    if (!mount) return;
    const base = new URL('../', document.currentScript.src);
    const template = document.createElement('template');
    template.innerHTML = `
<footer class="footer footerfondo" id="contacto">
    <div class="container footer-grid">
        <div>
            <a class="logo" href="index.html#inicio">
                <picture class="brand-picture">
                    <img alt="SIGNED365 · Más que una firma" class="brand-logo logo-light" src="assets/logo-color.png">
                        <img alt="" aria-hidden="true" class="brand-logo logo-dark" src="assets/logo-blanco.png">
                        
                    
                </picture>
            </a>
            <p>
                Av. 12 de Octubre N24-739 y Av. Colón, Edificio Boreal, Of. 410, 4to Piso, Torre A. CP:170523.
            </p>
        </div>
        <div>
            <h3>
                Soluciones
            </h3>
            <a href="pginter/facturacion-electronica.html" data-dv-id="el_271" data-dv-section="footer">
                Facturación
            </a>
            <a href="index.html#firma" data-dv-id="el_272" data-dv-section="footer">
                Firma electrónica
            </a>
            <a href="index.html#planes" data-dv-id="el_273" data-dv-section="footer">
                Planes
            </a>
            <p>
                <h3>
                    Enlaces Directos
                </h3>
                <a href="https://heypilas.signed365.com/app_Login/" target="_blank">Ir a E.V.A.</a>
                <a href="https://drive.corporaciondfl.com/index.php/s/GmockEHA2d7c294/download/app365.apk" target="_blank">Descargar APP365 🤖</a>
                <a href="https://heypilas.signed365.com/365consultas/" target="_blank">Consulta de solicitudes</a>
                <a href="https://heypilas.signed365.com/api_progs_generic/reporte_tarjetas365.php" target="_blank">Consulta de tarjetas365</a>
            </p>
        </div>
        <div>
            <h3>
                Recursos
            </h3>
            <a href="manualsig365/index.html" target="_blank" rel="noopener" data-dv-id="el_274" data-dv-section="footer">
                Instructivo digital
            </a>
            <a href="index.html#funciona">
                Cómo funciona
            </a>
            <a href="index.html#recursos">
                Blog y guías
            </a>
            <a href="index.html#casos">
                Casos de uso
            </a>
        </div>
        <div id="ayuda">
            <h3>
                Ayuda
            </h3>
            <a href="index.html#faq">
                Preguntas frecuentes
            </a>
            <a href="https://www.corporaciondfl.com/es/sugerencias_quejas.html#sugerencias" id="ejercicioderechos" target="_blank" rel="noopener">
                Ejercicio de derechos
            </a>
            <a href="https://wa.me/593997367365?text=Hola%2C%20necesito%20chat%20con%20un%20asesor%20de%20SIGNED365,%20escribo%20desde%20la%20web." target="_blank" rel="noopener" data-dv-id="el_275" data-dv-section="footer">
                Chat con asesor
            </a>
            <a href="https://form.jotform.com/signed365/soporte" rel="noopener" target="_blank">
                Crear ticket
            </a>
            <a href="pginter/terminos.html" data-dv-id="el_276" data-dv-section="footer">Términos y políticas</a>
            <!-- Modal Legal   -->
            <button aria-controls="legal-modal" aria-haspopup="dialog" class="footer-legal-trigger" id="legal-open" type="button">
                <span aria-hidden="true">
                    ⚖
                </span>
                    Legal
            </button>
        </div>
        <div>
            <h3>
                Contacto
            </h3>
            <p>
                Ventas: +593997367365<br/>
                Soporte: +593989107058<br/>
                ventas@corporaciondfl.com<br/>
            </p>
            <a href="https://www.corporaciondfl.com/" rel="noopener" target="_blank">
                Visitar Corporación DFL →
            </a>
        </div>
    </div>
    <div class="container footer-bottom">
        <span>
            ©
            <span id="year">
                2026
            </span>
            SIGNED365. Todos los derechos reservados.
        </span>
        <span>
            Desarrollado por DAV2
        </span>
    </div>
</footer>
    `;
    /* 02. Resolver rutas desde la raíz, incluso con file://. */
    template.content.querySelectorAll('[href], [src]').forEach(element => {
        const attribute = element.hasAttribute('href') ? 'href' : 'src';
        element.setAttribute(attribute, new URL(element.getAttribute(attribute), base).href);
    });
    mount.replaceWith(template.content);
})();
