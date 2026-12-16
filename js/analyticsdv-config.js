/* AnalyticsDv V10-4.2 | Configuración pública. No contiene secretos.
   Activar transporte solo tras autorización y validación del colector.
   Contrato V3.2 confirmado documentalmente; activación independiente. */
(() => {
    'use strict';
    const key = 'c9bea742-58a1-4efa-affc-4e49f04c450b';
    const endpoint = 'https://pdtfbfrcyvgalpwxfdck.supabase.co/functions/v1/dv-collect';
    const pages = {
        "/": "inicio",
        "/index.html": "inicio",
        "/pginter/facturacion-electronica.html": "facturacion-electronica",
        "/pginter/firma-de-documentos.html": "firma-de-documentos",
        "/pginter/gestor-multifirma.html": "gestor-multifirma",
        "/pginter/blog.html": "blog",
        "/pginter/recursos.html": "recursos",
        "/pginter/soluciones.html": "soluciones",
        "/pginter/faq.html": "faq",
        "/pginter/como-firmar-un-pdf.html": "como-firmar-un-pdf",
        "/pginter/como-hacer-una-factura-electronica.html": "como-hacer-una-factura-electronica",
        "/pginter/como-firmar-un-contrato-entre-varias-personas.html": "como-firmar-un-contrato-entre-varias-personas"
    };
    window.SIGNED365_DV_CONFIG = Object.freeze({
        key, endpoint, pages: Object.freeze(pages),
        extraPages: Object.freeze({
        "/manualsig365/": "manual-inicio",
        "/manualsig365/index.html": "manual-inicio",
        "/manualsig365/fase-1.html": "manual-fase-1",
        "/manualsig365/fase-2.html": "manual-fase-2",
        "/manualsig365/fase-3.html": "manual-fase-3",
        "/manualsig365/autorizacion-sri.html": "manual-autorizacion-sri",
        "/manualsig365/ayuda.html": "manual-ayuda",
        "/manualsig365/ayuda-2.html": "manual-ayuda-2",
        "/terminos.html": "terminos",
        "/pginter/terminos.html": "terminos",
        "/pginter/faq-emb.html": "faq-emb"
}),
        transportEnabled: false,
        extendedEnabled: false,
        extraViewsEnabled: false
    });
})();
