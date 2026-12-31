/* Ridge Paper helpers: icons, ridge art, hydrate. Classic script, no network. */
(function () {
  var P = {"home":"<path d=\"M3 10.5 12 3l9 7.5\"/><path d=\"M5 9.5V20h14V9.5\"/>","search":"<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/>","file":"<path d=\"M14 3H6v18h12V7z\"/><path d=\"M14 3v4h4\"/>","cal":"<rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15\" rx=\"2\"/><path d=\"M3.5 10h17M8 3v4M16 3v4\"/>","plus":"<path d=\"M12 5v14M5 12h14\"/>","print":"<path d=\"M7 9V3h10v6\"/><rect x=\"3.5\" y=\"9\" width=\"17\" height=\"8\" rx=\"2\"/><path d=\"M7 14h10v7H7z\"/>","gear":"<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1\"/>","code":"<path d=\"m8 8-4 4 4 4M16 8l4 4-4 4\"/>","bulb":"<path d=\"M9 18h6M10 21h4\"/><path d=\"M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z\"/>","wrench":"<path d=\"M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3z\"/><path d=\"M14.5 6.5 17 4\"/>","chart":"<path d=\"M4 20V4M4 20h16\"/><path d=\"m7 15 4-4 3 3 5-6\"/>","trophy":"<path d=\"M8 4h8v5a4 4 0 0 1-8 0z\"/><path d=\"M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8\"/>","compass":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m15.5 8.5-2 5-5 2 2-5z\"/>","flag":"<path d=\"M5 21V4M5 4h11l-2 4 2 4H5\"/>","check":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m8.5 12 2.5 2.5 4.5-5\"/>","alert":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7.5v5M12 16h.01\"/>","clock":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>","users":"<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2.5 20a6.5 6.5 0 0 1 13 0\"/><path d=\"M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6\"/>","tag":"<path d=\"M3 12V4h8l10 10-8 8z\"/><circle cx=\"7.5\" cy=\"8.5\" r=\"1\"/>","msg":"<path d=\"M4 5h16v11H9l-5 4z\"/>","hist":"<path d=\"M3 12a9 9 0 1 0 3-6.7\"/><path d=\"M3 4v4h4M12 8v4l3 2\"/>","book":"<path d=\"M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3\"/><path d=\"M20 4v14h-7\"/>","ruler":"<path d=\"m3 17 14-14 4 4L7 21z\"/><path d=\"m7 13 2 2M10 10l2 2M13 7l2 2\"/>","table":"<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"1.5\"/><path d=\"M3.5 10h17M3.5 15h17M10 4.5v15\"/>","arrow":"<path d=\"M5 12h14M13 6l6 6-6 6\"/>","x":"<path d=\"M6 6l12 12M18 6 6 18\"/>","star":"<path d=\"m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z\"/>","more":"<path d=\"M5 12h.01M12 12h.01M19 12h.01\" stroke-width=\"3\"/>","trash":"<path d=\"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6\"/>","user":"<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/>","text":"<path d=\"M5 7V5h14v2M12 5v14M9 19h6\"/>","heading":"<path d=\"M5 5v14M13 5v14M5 12h8M17 12.5a2 2 0 1 1 3.4 1.4L17 19h4\"/>","list":"<path d=\"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01\" />","numlist":"<path d=\"M10 6h10M10 12h10M10 18h10M4 5l1.5-1v5M3.5 14.5a1.5 1.5 0 1 1 2.6 1L3.5 19h3\"/>","todo":"<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"3\"/><path d=\"m8.5 12 2.5 2.5 4.5-5\"/>","quote":"<path d=\"M6 5v14M10 8h9M10 12h9M10 16h6\"/>","toggle":"<path d=\"m9 6 7 6-7 6z\"/>","slash":"<path d=\"m15 4-6 16\"/>","cloud":"<path d=\"M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 8.5 4.5 4.5 0 0 1 17.5 18z\"/>","moon":"<path d=\"M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z\"/>","link":"<path d=\"M14 4h6v6M20 4l-9 9M18 14v6H4V6h6\"/>","copy":"<rect x=\"8\" y=\"8\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M16 8V4H4v12h4\"/>","up":"<path d=\"M12 19V5M6 11l6-6 6 6\"/>","down":"<path d=\"M12 5v14M6 13l6 6 6-6\"/>","download":"<path d=\"M12 4v11M7 10l5 5 5-5M5 20h14\"/>","upload":"<path d=\"M12 15V4M7 9l5-5 5 5M5 20h14\"/>","right":"<path d=\"m9 6 6 6-6 6\"/>","logout":"<path d=\"M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10\"/>","pkey":"<circle cx=\"8\" cy=\"15\" r=\"4\"/><path d=\"m11 12 9-9M16 7l3 3M14 9l2 2\"/>","mail":"<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"m3.5 6.5 8.5 7 8.5-7\"/>","uplus":"<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2.5 20a6.5 6.5 0 0 1 13 0M19 8v6M16 11h6\"/>","image":"<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"1.5\"/><path d=\"m20.5 16-5-5-9 8.5\"/>","lock":"<rect x=\"5\" y=\"10.5\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 10.5V7.5a4 4 0 0 1 8 0v3\"/>","camera":"<path d=\"M4 8h3l2-3h6l2 3h3v11H4z\"/><circle cx=\"12\" cy=\"13\" r=\"3.5\"/>","send":"<path d=\"m4 12 16-8-6 16-2.5-6.5z\"/>","left":"<path d=\"m15 6-6 6 6 6\"/>","help":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.5 9.2a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1 1-1.1 1.8v.3M12 17h.01\"/>","wifioff":"<path d=\"M3 3l18 18M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5-2.7M14 10.3A10 10 0 0 1 19 13M2 9.5a15 15 0 0 1 4.5-2.8M10.5 5.6A15 15 0 0 1 22 9.5M12 20h.01\"/>","unlock":"<rect x=\"5\" y=\"10.5\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 10.5V7.5a4 4 0 0 1 7.7-1.5\"/>"};
  function icon(n, size, cls) {
    size = size || 16;
    return '<svg class="rp-ic' + (cls ? ' ' + cls : '') + '" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || P.file) + '</svg>';
  }
  // Port of the app's canvas ridge (index.html art()), drawn as SVG with token colours.
  function ridge(w, h, night) {
    var seed = 198, r = function () { return (seed = seed * 16807 % 2147483647) / 2147483647; };
    var bands = [[.5,.45,.54,.4,.52,.56,.51,.59,.53,.42,.47],[.48,.59,.5,.61,.54,.62,.58,.68,.56,.5,.39],[.46,.53,.63,.59,.69,.71,.68,.62,.63,.57,.6],[.54,.65,.67,.76,.8,.78,.72,.68,.75,.65,.58],[.72,.77,.84,.86,.94,.91,.85,.83,.78,.76,.7],[.77,.85,.87,.92,.98,1,.96,.9,.88,.8,.74]];
    var id = 'rpa' + Math.round(Math.random() * 1e9);
    var s = '<svg class="rp-art" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" aria-hidden="true"><defs>' +
      '<linearGradient id="' + id + 's" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--art-sky-1)"/><stop offset=".34" style="stop-color:var(--art-sky-2)"/><stop offset=".62" style="stop-color:var(--art-sky-3)"/><stop offset="1" style="stop-color:var(--art-sky-4)"/></linearGradient>' +
      '<radialGradient id="' + id + 'g"><stop offset="0" style="stop-color:var(--art-sun);stop-opacity:1"/><stop offset=".33" style="stop-color:var(--art-sun);stop-opacity:.9"/><stop offset=".34" style="stop-color:var(--art-sun);stop-opacity:.5"/><stop offset="1" style="stop-color:var(--art-sun);stop-opacity:0"/></radialGradient>' +
      '</defs><rect width="' + w + '" height="' + h + '" fill="url(#' + id + 's)"/>';
    if (night) {
      var s2 = 777, q = function () { return (s2 = s2 * 16807 % 2147483647) / 2147483647; };
      for (var i = 0; i < 70; i++) { var x = q() * w, y = q() * h * .55, a = .25 + q() * .6; s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + ((q() < .12 ? 1.6 : .9)) + '" style="fill:var(--art-sun)" opacity="' + a.toFixed(2) + '"/>'; }
      var mx = .71 * w, my = .51 * h, R = h * .07;
      s += '<mask id="' + id + 'm"><rect width="' + w + '" height="' + h + '" fill="#fff"/><circle cx="' + (mx + R * .45) + '" cy="' + (my - R * .28) + '" r="' + R * .9 + '" fill="#000"/></mask><circle cx="' + mx + '" cy="' + my + '" r="' + R + '" style="fill:var(--art-sun)" mask="url(#' + id + 'm)"/>';
    } else {
      s += '<circle cx="' + .71 * w + '" cy="' + .49 * h + '" r="' + h * .23 + '" fill="url(#' + id + 'g)"/>';
    }
    bands.forEach(function (v, j) {
      var pts = [];
      function split(x, y, X, Y) { if (X - x < 3) { pts.push([x, y]); return; } var a = (x + X) / 2, b = (y + Y) / 2 + (r() - .5) * Math.pow(X - x, .74) * (j < 3 ? 1.25 : .5); split(x, y, a, b); split(a, b, X, Y); }
      for (var i = 0; i < 10; i++) split(w * i / 10, h * v[i], w * (i + 1) / 10, h * v[i + 1]);
      pts.push([w, h * v[10]]);
      var d = 'M0 ' + h; for (var k = 0; k < pts.length; k += 2) d += 'L' + pts[k][0].toFixed(1) + ' ' + pts[k][1].toFixed(1);
      d += 'L' + w + ' ' + (h * v[10]).toFixed(1) + 'L' + w + ' ' + h + 'Z';
      s += '<path d="' + d + '" style="fill:var(--art-band-' + (j + 1) + ')"/>';
    });
    return s + '</svg>';
  }
  function isDark(el) {
    var t = el.closest('.rp-dark,.rp-light,[data-theme]');
    if (t) return t.classList.contains('rp-dark') || t.getAttribute('data-theme') === 'dark';
    return document.body.classList.contains('dark') || document.documentElement.getAttribute('data-theme') === 'dark';
  }
  function hydrate(root) {
    root = root || document;
    root.querySelectorAll('i[data-i]').forEach(function (el) {
      var t = document.createElement('span'); t.innerHTML = icon(el.getAttribute('data-i'), +(el.getAttribute('data-s') || 16), el.className);
      el.replaceWith(t.firstChild);
    });
    root.querySelectorAll('[data-art]').forEach(function (el) {
      var w = Math.max(320, Math.round(el.clientWidth || 800)), h = Math.max(160, Math.round(el.clientHeight || 300));
      var old = el.querySelector(':scope > svg.rp-art'); if (old) old.remove();
      el.insertAdjacentHTML('afterbegin', ridge(w, h, isDark(el)));
    });
  }
  function redrawArt() { document.querySelectorAll('[data-art]').forEach(function (el) { var o = el.querySelector(':scope > svg.rp-art'); if (o) o.remove(); }); hydrate(); }
  if (window.MutationObserver) new MutationObserver(redrawArt).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
  window.RidgePaper = { icons: P, icon: icon, ridge: ridge, hydrate: hydrate };
})();
