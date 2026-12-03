/* ============================================================
   SIGNED365 | V9.1 · Movimiento interactivo de imágenes
   Portada y funciones principales de las soluciones.
   ============================================================ */
(() => {
    'use strict';

    // 01. Configuración compartida.
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const amplitude = 12;

    // 02. Movimiento suave y retorno a la posición original.
    function bindMotion(area, target, prefix) {
        function reset() {
            target.style.setProperty(`--${prefix}-x`, '0px');
            target.style.setProperty(`--${prefix}-y`, '0px');
        }

        area.addEventListener('pointermove', event => {
            if (reduced.matches || !finePointer.matches || event.pointerType === 'touch') return;
            const rect = area.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            const x = Math.max(-1, Math.min(1, 2 * (event.clientX - rect.left) / rect.width - 1));
            const y = Math.max(-1, Math.min(1, 2 * (event.clientY - rect.top) / rect.height - 1));
            target.style.setProperty(`--${prefix}-x`, `${x * amplitude}px`);
            target.style.setProperty(`--${prefix}-y`, `${y * amplitude}px`);
        }, { passive: true });

        area.addEventListener('pointerleave', reset);
        area.addEventListener('pointercancel', reset);
        window.addEventListener('blur', reset);
        reduced.addEventListener('change', reset);
        finePointer.addEventListener('change', reset);
    }

    // 03. Portada: movimiento dentro del escenario del slider.
    const stage = document.querySelector('#portada .home-banner-stage');
    const motion = stage?.querySelector('.home-banner-motion');
    if (stage && motion) {
        bindMotion(stage, motion, 'banner');
    }

    // 04. Funciones principales: movimiento sobre cada imagen.
    document.querySelectorAll('#funciones .feature-row > img.platform-feature-image').forEach(image => {
        bindMotion(image, image, 'feature');
    });
})();
