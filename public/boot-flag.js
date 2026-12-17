(function () {
  var r = document.documentElement;
  var q = location.search;
  var h = location.hash;
  r.classList.add('js');
  var t = (q.match(/[?&]tema=([a-z]+)/) || [])[1];
  if (t === 'ciano' || t === 'verde' || t === 'magenta') r.classList.add('tema-' + t);
  var pula = /[?&]pronto\b/.test(q) || (h && h !== '#' && h !== '#inicio');
  if (!pula) {
    r.classList.add('abertura');
    setTimeout(function () {
      if (r.classList.contains('abertura') && !window.__abreRodando) {
        r.classList.remove('abertura');
      }
    }, 4500);
  }
})();
