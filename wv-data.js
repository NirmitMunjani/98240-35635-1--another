/* Runs before the page: joins the client's details with the sample, so every part has something to show. */
(function () {
  var S = window.__RJ_SAMPLE, live = null;
  try { if (window.parent !== window && window.parent.__WV_FORM_CFG) live = window.parent.__WV_FORM_CFG(); } catch (e) {}
  var C = live || window.__WV_WD, D = JSON.parse(JSON.stringify(S));
  (function merge(a, b) { Object.keys(b || {}).forEach(function (k) { var x = b[k]; if (x && typeof x === 'object' && !Array.isArray(x) && a[k] && typeof a[k] === 'object') merge(a[k], x); else a[k] = x; }); })(D, C);
  window.__RJ = D;
})();
