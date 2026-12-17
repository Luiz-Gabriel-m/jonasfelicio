(function () {
  var r = document.documentElement;
  var q = location.search;
  r.classList.add('js');
  var t = (q.match(/[?&]tema=([a-z]+)/) || [])[1];
  if (t === 'ciano' || t === 'verde' || t === 'magenta') r.classList.add('tema-' + t);
})();
