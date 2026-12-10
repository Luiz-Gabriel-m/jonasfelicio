(function () {
  var r = document.documentElement;
  var q = location.search;
  r.classList.add('js');
  try {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  } catch (e) {}
  var t = (q.match(/[?&]tema=([a-z]+)/) || [])[1];
  if (t === 'ciano' || t === 'verde' || t === 'magenta') r.classList.add('tema-' + t);
  if (/[?&]lente\b/.test(q)) r.classList.add('mostra-lente');
  var pronto =
    /[?&]pronto\b/.test(q) ||
    matchMedia('(prefers-reduced-motion: reduce)').matches ||
    location.hash.length > 1;
  if (!pronto) {
    r.classList.add('abertura');
    setTimeout(function () {
      if (!window.__kromo) r.classList.remove('abertura');
    }, 4000);
  }
})();
