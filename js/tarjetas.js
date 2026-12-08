// El foco dorado de las tarjetas sigue al cursor. Va en un fichero y no
// dentro del HTML porque la politica de seguridad de la web es
// script-src 'self': un <script> suelto en la pagina seria bloqueado.
(function () {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var tarjetas = document.querySelectorAll('.card, .metric');
  for (var i = 0; i < tarjetas.length; i++) {
    (function (t) {
      t.addEventListener('pointermove', function (e) {
        // Se recalcula en cada movimiento: asi el foco no se descoloca
        // cuando la tarjeta esta aumentada.
        var r = t.getBoundingClientRect();
        t.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        t.style.setProperty('--my', (e.clientY - r.top) + 'px');
      }, { passive: true });
    })(tarjetas[i]);
  }
})();
