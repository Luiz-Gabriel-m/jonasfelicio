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
  var hashSecao = location.hash.length > 1 && location.hash !== '#inicio';
  var pronto = /[?&]pronto\b/.test(q) || hashSecao;
  if (!pronto) {
    r.classList.add('abertura');
    setTimeout(function () {
      if (!window.__kromo) r.classList.remove('abertura');
    }, 5500);
  }
})();
