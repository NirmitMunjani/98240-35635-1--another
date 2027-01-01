/* Rajwada: draws the client's details into the page before the page's own scripts start
   (opening.js, app.js, petals.js ... see the ceremonies, the words of the couple's line and the photos as they are here).
   Data: window.__RJ (the sample with the client's details laid over it, by wv-data.js), or the sample alone offline.
   Only textContent and src/href are set: nothing the client types becomes markup. */
(function () {
  var D = window.__RJ || window.__RJ_SAMPLE; if (!D) return;
  var T = D.t || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function has(v) { return v != null && String(v).trim() !== ''; }
  function txt(sel, v, r) { $$(sel, r).forEach(function (e) { e.textContent = has(v) ? String(v) : ''; e.hidden = !has(v); }); }
  var MONTHS = ['જાન્યુઆરી', 'ફેબ્રુઆરી', 'માર્ચ', 'એપ્રિલ', 'મે', 'જૂન', 'જુલાઈ', 'ઓગસ્ટ', 'સપ્ટેમ્બર', 'ઓક્ટોબર', 'નવેમ્બર', 'ડિસેમ્બર'];
  var DAYS = ['રવિવાર', 'સોમવાર', 'મંગળવાર', 'બુધવાર', 'ગુરૂવાર', 'શુક્રવાર', 'શનિવાર'];
  function gu(v) { return String(v).replace(/\d/g, function (d) { return '૦૧૨૩૪૫૬૭૮૯'.charAt(+d); }); }
  function nth(d) { return gu(d); }
  function ymd(v) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v || '')); return m ? { y: +m[1], m: +m[2], d: +m[3] } : null; }
  function hm(v) { var m = /T(\d{2}):(\d{2})/.exec(String(v || '')); if (!m) return ''; var h = +m[1], ap = h < 12 ? 'AM' : 'PM'; h = h % 12 || 12; return h + ':' + m[2] + ' ' + ap; }

  /* ---- the editor's preview reloads on every change: the opening shows the first time only ---- */
  var inF = false; try { inF = window.parent !== window; } catch (e) { inF = true; }
  var seen = false;
  try { seen = inF && !/[?&]wvguest=1/.test(location.search) && sessionStorage.getItem('rjIntro') === '1'; if (inF) sessionStorage.setItem('rjIntro', '1'); } catch (e) {}
  if (seen || /[?&]skip=1/.test(location.search)) { var op = $('.opening'); if (op) op.remove(); document.documentElement.classList.remove('has-opening'); }

  /* ---- the opening ---- */
  txt('.opening__shloka', T.shloka); txt('.opening__greeting', T.welcome); txt('.opening__tap', T.tap);

  /* ---- the names: who comes first (the bride's family's card has the bride first) ---- */
  var bride = { first: D.bride, sur: D.bSur, hon: T.bHon, rel: T.bRel, par: T.bParents, place: T.bPlace, grel: T.bGRel, grand: T.bGrand };
  var groom = { first: D.groom, sur: D.gSur, hon: T.gHon, rel: T.gRel, par: T.gParents, place: T.gPlace, grel: T.gGRel, grand: T.gGrand };
  var two = D.order === 'groom' ? [groom, bride] : [bride, groom];
  $$('.hero__name').forEach(function (n, i) { var p = two[i] || {}; txt('.hero__first', p.first, n); txt('.hero__family', p.sur, n); });
  txt('.hero__amp', T.weds);
  $$('.family__text').forEach(function (b, i) {
    var p = two[i] || {};
    txt('.family__honorific', p.hon, b); txt('.family__first', p.first, b); txt('.family__surname', p.sur, b);
    txt('.family__relation', has(p.par) ? p.rel : '', b); txt('.family__parents', p.par, b); txt('.family__seat', p.place, b);
    txt('.family__grel', has(p.grand) ? p.grel : '', b); txt('.family__grand', p.grand, b);   /* the grandparents (v4, 2026-12-21): only when written */
  });
  txt('.families__weds', T.weds);
  var who = [D.order === 'groom' ? D.groom : D.bride, D.order === 'groom' ? D.bride : D.groom].filter(has).join(' & ');
  if (D.title) document.title = D.title;

  /* ---- the wedding date under the petals ---- */
  var w = ymd(D.iso), time = D.timeText || hm(D.iso), hint = $('.save-date__hint');
  if (hint) [].slice.call(hint.childNodes).forEach(function (n) { if (n.nodeType === 3 && n.nodeValue.trim()) n.nodeValue = ' ' + (T.sdHint || '') + ' '; });
  if (w) {
    var wd = new Date(w.y, w.m - 1, w.d);
    txt('.save-date__weekday', DAYS[wd.getDay()]);
    var day = $('.save-date__day'); if (day) { day.textContent = nth(w.d) + ' ' + MONTHS[w.m - 1] + ' ' + gu(w.y); day.setAttribute('datetime', D.iso.slice(0, 10)); }
    txt('.save-date__lagna', time ? (has(T.lagna) ? T.lagna + ' · ' : '') + time : '');
  } else { var sd = $('.save-date'); if (sd) sd.hidden = true; }

  /* ---- the ceremonies: one little scroll for each, the dancer behind it at alternate sides ---- */
  var ICONS = ['ganesha', 'kalash', 'haldi', 'mehendi', 'sangeet', 'baraat', 'mandap', 'agni', 'reception', 'ganesh-gold', 'chhatri', 'cone', 'dholak',
    'jhoomar', 'cocktail', 'dinner', 'stage', 'camel', 'peacock', 'lantern', 'lotus'];
  function icon(e) {
    var k = String(e.icon || 'auto');
    if (k === 'none') return '';
    if (ICONS.indexOf(k) < 0) {   /* Auto: a picture from the function's name */
      var n = String(e.name || '').toLowerCase();
      if (/haldi|pithi|peethi|ubtan|tel ?baan|tel ?chadh/.test(n)) k = 'haldi';
      else if (/meh(e|a)?n?di|mehndi|henna/.test(n)) k = 'mehendi';
      else if (/baraat|barat|ghodi|ghudchadi|ghurchadi|nikasi|bindori|bandoli/.test(n)) k = 'baraat';
      else if (/ganesh|vinayak|sthapana|puja|pooja|katha|path\b|chowki|bhajan|jagran|satsang/.test(n)) k = 'ganesha';
      else if (/havan|hawan|yagya|yagna|phera|fera|saat/.test(n)) k = 'agni';
      else if (/mandap|griha|grah|shanti|kalash|tilak|sagai|roka|chak|bhaat|mayra|mahira/.test(n)) k = 'kalash';
      else if (/cocktail/.test(n)) k = 'cocktail';
      else if (/dinner|lunch|bhoj|prati|daawat|dawat/.test(n)) k = 'dinner';
      else if (/sangeet|music|dance|garba|dandiya|ladies|mahila/.test(n)) k = 'sangeet';
      else if (/\bdj\b|party|night/.test(n)) k = 'reception';
      else if (/reception|aashirwad|ashirwad|welcome/.test(n)) k = 'stage';
      else if (/vivah|shaadi|shadi|wedding|varmala|jaimala|lagan|lagna|marriage|kanyadaan|vidaai|vidai/.test(n)) k = 'mandap';
      else k = 'lotus';
    }
    return 'media/events/' + k + '.webp';
  }
  var box = $('.ceremonies__scrolls'), tpl = box && $('.ceremony-scroll', box);
  var evs = (D.events || []).filter(function (e) { return e && has(e.name); });
  if (tpl) {
    $$('.ceremony-scroll', box).forEach(function (a) { a.remove(); });
    evs.forEach(function (e, i) {
      var a = tpl.cloneNode(true), im = $('.ceremony-scroll__icon', a), sheet = $('.ceremony-scroll__sheet', a);
      var own = has(e.img), pic = own ? e.img : icon(e);
      if (pic) { im.src = pic; im.classList.toggle('rj-own', own); } else { im.remove(); sheet.classList.remove('ceremony-scroll__sheet--icon'); }
      $('.ceremony-scroll__name', a).textContent = e.name;
      var when = $('.ceremony-scroll__when time', a), d = ymd(e.date), parts = [];
      when.textContent = '';
      if (d) { parts.push((e.weekday ? e.weekday + ', ' : '') + nth(d.d) + ' ' + MONTHS[d.m - 1]); when.setAttribute('datetime', e.date); } else { when.removeAttribute('datetime'); if (has(e.date)) parts.push(String(e.date)); }
      if (has(e.time)) parts.push(String(e.time));
      parts.forEach(function (p, k) { if (k) when.appendChild(document.createElement('br')); when.appendChild(document.createTextNode(p)); });
      if (has(e.place)) { var pl = document.createElement('p'); pl.className = 'vs-place'; pl.textContent = e.place; $('.ceremony-scroll__when', a).after(pl); ['note', 'verse'].forEach(function (k) { if (!has(e[k])) return; var x = document.createElement('p'); x.className = 'vs-' + k; x.textContent = e[k]; sheet.appendChild(x); }); } $('.ceremony-scroll__when', a).hidden = !parts.length; $('.ceremony-scroll__rule', a).hidden = !parts.length;
      var g = $('.ghoomar', a); if (g) { g.classList.toggle('ghoomar--left', i % 2 === 0); g.classList.toggle('ghoomar--right', i % 2 === 1); }
      box.appendChild(a);
    });
  }
  txt('.ceremonies__title', T.cerTitle);
  if (!evs.length) { var cs = $('.ceremonies'); if (cs) cs.hidden = true; }

  /* ---- the venue on the lake painting ---- */
  var V = D.venue || {}, ven = $('.lake__venue');
  txt('.lake .ceremonies__venue-label', T.venueLabel);
  if (ven) {
    ven.textContent = '';
    var words = String(V.name || '').trim().split(/\s+/).filter(Boolean), cut = Math.ceil(words.length / 2);
    [words.slice(0, cut).join(' '), words.slice(cut).join(' ')].filter(has).forEach(function (l) { var s = document.createElement('span'); s.textContent = l; ven.appendChild(s); ven.appendChild(document.createTextNode(' ')); });
    if (has(V.city)) { var c = document.createElement('span'); c.className = 'lake__city'; c.textContent = V.city; ven.appendChild(c); }
  }
  txt('.lake__place', V.addr);
  var q = String(V.map || '').trim(), map = /^https?:\/\//.test(q) ? q : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([V.name, V.addr || V.city].filter(has).join(', '));
  $$('.lake__pin, .lake .ceremonies__directions').forEach(function (a) { a.href = map; });
  var pin = $('.lake__pin'); if (pin) pin.setAttribute('aria-label', (V.name || 'The venue') + ' on Google Maps');
  var dir = $('.lake .ceremonies__directions span'); if (dir) dir.textContent = T.dirBtn || 'Get Directions';
  if (!has(V.name) && !has(V.addr)) { var lk = $('.lake'); if (lk) lk.hidden = true; }
  /* ---- the venue's own photo, if they gave one: in the painting's place and shape, under the name and the pin ---- */
  if (has(V.img) && !/udaipur_lake\.webp/.test(V.img)) {   /* the painting itself is the editor's starting picture */
    var la = $('.lake__art'), lf = $('.lake__frame'), ls = $('.lake');
    if (la && lf) { la.src = V.img; la.removeAttribute('width'); la.removeAttribute('height'); la.alt = V.name || 'The venue'; lf.classList.add('rj-own-venue'); if (ls) ls.setAttribute('aria-label', V.name || 'The venue'); }
  }

  /* ---- the couple at sunset: their own photo, in the arch, if they gave one ---- */
  if (has(D.couple)) {
    var fr = $('.sunset__frame'), pc = $('.sunset__pic');
    if (fr && pc) { $$('source', pc).forEach(function (s) { s.remove(); }); var ci = $('img', pc); ci.src = D.couple; ci.removeAttribute('width'); ci.removeAttribute('height'); fr.classList.add('rj-own'); }
  }
  var line = $('.forever__line');
  if (line) {
    line.textContent = '';
    String(T.forever || '').trim().split(/\s+/).filter(Boolean).forEach(function (wd, i) {
      if (i) line.appendChild(document.createTextNode(' '));
      var s = document.createElement('span'); s.className = 'forever__word'; s.style.setProperty('--i', i); s.textContent = wd; line.appendChild(s);
    });
    var fv = $('.forever'); if (fv) fv.hidden = !has(T.forever);
  }

  /* ---- our moments: the couple's photos hung on a silk cord, two to a row (three or four on a wide screen) ---- */
  var mom = $('.moments'), grid = mom && $('.moments__grid', mom);
  var pics = (D.gallery || []).filter(has);
  var CORD = '<svg class="mala-cord" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path class="c1" d="M0 4 Q50 44 100 4"/><path class="c2" d="M0 4 Q50 44 100 4"/></svg>';
  var FLOWER = '<svg viewBox="-16 -16 32 32" aria-hidden="true"><g fill="#e8730c">' + [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(function (a) { return '<ellipse cx="0" cy="-10" rx="4.6" ry="6" transform="rotate(' + a + ')"/>'; }).join('') +
    '</g><g fill="#f59a1b">' + [15, 60, 105, 150, 195, 240, 285, 330].map(function (a) { return '<ellipse cx="0" cy="-6.5" rx="4" ry="5" transform="rotate(' + a + ')"/>'; }).join('') +
    '</g><g fill="#ffc23a">' + [0, 72, 144, 216, 288].map(function (a) { return '<ellipse cx="0" cy="-3.4" rx="3" ry="3.6" transform="rotate(' + a + ')"/>'; }).join('') + '</g><circle r="2.2" fill="#c45a00"/></svg>';
  if (mom) {
    txt('.moments__title', T.momTitle); txt('.moments__sub', T.momSub);
    grid.textContent = '';
    var wide = window.matchMedia('(orientation: landscape) and (min-width: 760px)').matches, per = wide ? (window.innerWidth >= 1200 ? 4 : 3) : 2, TILT = [-4, 3, -2.5, 4, -3.5, 2.5], row = null;
    pics.forEach(function (src, i) {
      if (i % per === 0) {
        row = document.createElement('div'); row.className = 'mala-row mala-row--' + per;
        row.innerHTML = CORD + '<span class="mala-flower mala-flower--l">' + FLOWER + '</span><span class="mala-flower mala-flower--r">' + FLOWER + '</span>';
        grid.appendChild(row);
      }
      var k = i % per, n = Math.min(per, pics.length - (i - k)), t = (k + 0.5) / n;   /* where on the cord: it sags in the middle */
      var f = document.createElement('figure'); f.className = 'moment';
      f.style.setProperty('--r', TILT[i % TILT.length] + 'deg'); f.style.setProperty('--d', (-(i * 0.9) % 3.4) + 's');
      f.style.marginTop = Math.round(6 + 34 * 4 * t * (1 - t) * (n > 1 ? 1 : 0.9)) + 'px';
      var b = document.createElement('button'); b.type = 'button'; b.className = 'moment__open'; b.setAttribute('aria-label', 'Open photo ' + (i + 1));
      var im = document.createElement('img'); im.className = 'moment__img'; im.src = src; im.alt = ''; im.loading = 'lazy'; im.decoding = 'async';
      b.appendChild(im); f.appendChild(b); row.appendChild(f);
    });
    mom.hidden = !pics.length;
  }

  /* ---- the puppets and the ending ---- */
  txt('.kathputli__swing', T.swing);
  txt('.celebration__line', T.presence); txt('.celebration__label', has(T.from) ? T.fromLabel : ''); txt('.celebration__name', T.from);
  var ph = $('.celebration__phone'), num = String(T.fromPhone || '').replace(/[^\d+]/g, '');
  if (ph) { ph.hidden = num.length < 6; ph.textContent = T.fromPhone || ''; ph.href = 'tel:' + num; }

  /* ---- the song ---- */
  var au = $('audio.music'); if (au && has(D.song)) au.src = D.song;
})();
