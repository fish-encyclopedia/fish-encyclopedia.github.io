(function () {
  var cfg = window.FE, q = document.getElementById('q'), res = document.getElementById('res'), n = document.getElementById('n');
  var data = [];
  function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function run() {
    var v = norm(q.value.trim());
    if (v.length < 2) { res.innerHTML = ''; n.textContent = ''; return; }
    var words = v.split(/\s+/), out = [];
    for (var i = 0; i < data.length; i++) {
      var d = data[i], hay = d._h;
      var ok = true;
      for (var w = 0; w < words.length; w++) { if (hay.indexOf(words[w]) < 0) { ok = false; break; } }
      if (ok) out.push(d);
    }
    out.sort(function (a, b) { return (norm(a[1]).indexOf(v) === 0 ? 0 : 1) - (norm(b[1]).indexOf(v) === 0 ? 0 : 1) || a[1].localeCompare(b[1]); });
    n.textContent = out.length ? cfg.count.replace('{n}', out.length) : cfg.none;
    res.innerHTML = out.slice(0, 120).map(function (d) {
      return '<a class="card" href="/' + cfg.lang + '/' + cfg.dir + '/' + d[0].replace(/_/g, '-') + '.html">' + (d[5] ? '<span class="thumb ph"><img loading="lazy" src="' + esc(d[5]) + '" alt="" width="240" height="160" onerror="this.onerror=null;this.src=\'/img/ill/' + d[4] + '\';this.parentNode.classList.remove(\'ph\')"></span>' : '<span class="thumb"><img loading="lazy" src="/img/ill/' + d[4] + '" alt="" width="160" height="110"></span>') + '<span class="nm">' + esc(d[1]) + '</span><span class="sci">' + esc(d[2]) + '</span></a>';
    }).join('');
  }
  fetch('/assets/search-' + cfg.lang + '.json').then(function (r) { return r.json(); }).then(function (j) {
    data = j; data.forEach(function (d) { d._h = norm(d[1] + ' ' + d[2] + ' ' + d[3]); });
    var p = new URLSearchParams(location.search).get('q'); if (p) q.value = p;
    run();
  });
  q.addEventListener('input', run);
})();
