/* Smile Zentrum – „stúdió” réteg az oldal render() köré.
   Ami itt van, azt az admin és a szerkesztő vezérli:
   - árak EGYETLEN forrásból (data.pricing): árlista, kezeléskártyák „ab …” ára, Sparrechner, részletes panel
   - nyitvatartás (data.schedule): kapcsolat-blokk órái és a hero „most elérhetők vagyunk” jelzése
   - értesítősáv időzítése (data.notice.from / to)
   - szekciók sorrendje és elrejtése (data.layout)
   - fordítások, amelyeket az adminban / szerkesztőben írtak át (data.i18n.hu / en, az i18n.js fölé)
   - bemutató: helyben gyűjtött kattintások (admin › Statisztika „Az Ön kattintásai”) */
(function () {
  var LOCALE = { de: 'de-DE', hu: 'hu-HU', en: 'en-GB' };
  var P_TXT = { free: { de: 'gratis', hu: 'ingyenes', en: 'free' }, ask: { de: 'auf Anfrage', hu: 'egyedi ajánlat', en: 'on request' } };
  var P_UNIT = { jaw: { de: '/ Kiefer', hu: '/ állcsont', en: '/ jaw' }, tooth: { de: '/ Zahn', hu: '/ fog', en: '/ tooth' } };
  var STAND = { de: 'Preisstand', hu: 'Árak érvényesek:', en: 'Prices as of' };
  var DN = {
    de: ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'],
    hu: ['Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek', 'Szombat', 'Vasárnap'],
    en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  };
  var PH = { de: ' (telefonisch)', hu: ' (telefonon)', en: ' (phone)' };
  var SZ = window.SZ = { P_TXT: P_TXT, P_UNIT: P_UNIT, DN: DN };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------- összefésülés ----------
     mentett tartalom a német alap fölé: a tömbök hossza a MENTÉSÉ (így a törlés és az új elem is megmarad) */
  function keep(a, b) {
    if (b === undefined || b === null) return a;
    if (Array.isArray(b)) return b.map(function (x, i) { return keep(Array.isArray(a) ? a[i] : undefined, x); });
    if (a && typeof a === 'object' && !Array.isArray(a) && typeof b === 'object') { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = keep(a[k], b[k]); return o; }
    return b;
  }
  /* fordítás-réteg az i18n.js fölé: a tömbök a hosszabbik hosszát kapják */
  function ovl(a, b) {
    if (b === undefined || b === null) return a;
    if (Array.isArray(a) || Array.isArray(b)) {
      var A = Array.isArray(a) ? a : [], B = Array.isArray(b) ? b : [], n = Math.max(A.length, B.length), r = [];
      for (var i = 0; i < n; i++) r.push(ovl(A[i], B[i])); return r;
    }
    if (a && typeof a === 'object' && typeof b === 'object') { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = ovl(a[k], b[k]); return o; }
    return b;
  }
  SZ.keep = keep; SZ.ovl = ovl;
  SZ.merge = function (defs, d0) { return keep(defs, d0); };
  SZ.tr = function (LG, base) { return ovl((window.SZ_I18N || {})[LG] || {}, ((base && base.i18n) || {})[LG] || {}); };

  /* ---------- árak ---------- */
  SZ.priceText = function (x, LG) {
    LG = LG || 'de'; var nf = new Intl.NumberFormat(LOCALE[LG]), n = function (v) { return nf.format(+v || 0); };
    if (!x) return '';
    if (x.kind === 'free' || x.kind === 'ask') return P_TXT[x.kind][LG];
    if (x.kind === 'range') return LG === 'en' ? '€' + n(x.price) + ' – ' + n(x.to) : LG === 'hu' ? n(x.price) + '–' + n(x.to) + ' €' : n(x.price) + ' – ' + n(x.to) + ' €';
    if (x.kind === 'from') return LG === 'en' ? 'from €' + n(x.price) : LG === 'hu' ? n(x.price) + ' €-tól' : 'ab ' + n(x.price) + ' €';
    return LG === 'en' ? '€' + n(x.price) : n(x.price) + ' €';
  };
  function nm(o, LG) { return o && typeof o === 'object' ? (o[LG] || o.de || '') : (o || ''); }
  SZ.nm = nm;
  SZ.pre = function (d, LG) {
    var PZ = d.pricing; if (!PZ || !PZ.groups) return d;
    var PI = {}; PZ.groups.forEach(function (g) { (g.items || []).forEach(function (x) { PI[x.id] = x; }); });
    SZ.PI = PI;
    d.prices = Object.assign({}, d.prices, { groups: PZ.groups.map(function (g) { return { title: nm(g.title, LG), items: (g.items || []).map(function (x) { return { name: nm(x.name, LG), price: SZ.priceText(x, LG) }; }) }; }) });
    d.services = Object.assign({}, d.services, { items: d.services.items.map(function (s) {
      var p = s.priceRef && PI[s.priceRef]; if (!p) return s;
      return Object.assign({}, s, { price: SZ.priceText(p, LG) + (s.priceUnit && P_UNIT[s.priceUnit] ? ' ' + P_UNIT[s.priceUnit][LG] : ''), _auto: 1 });
    }) });
    var ci = [];
    PZ.groups.forEach(function (g) { (g.items || []).forEach(function (x) { if (x.calc && x.cmp && x.price) ci.push({ id: x.id, name: nm(x.name, LG), hu: +x.price, at: +x.cmp.at || 0, de: +x.cmp.de || 0, ch: +x.cmp.ch || 0, qty: +x.qty || 0 }); }); });
    if (ci.length) {
      var sig = ci.map(function (x) { return x.id; }).join('|');
      if (window._cqSig !== sig) { window._cq = null; window._cqSig = sig; } /* új tételsor → a darabszámok újraindulnak */
      d.calc = Object.assign({}, d.calc, { items: ci });
    }
    return d;
  };

  /* ---------- nyitvatartás ---------- */
  function hm(s) { var p = String(s || '').split(':'); return (+p[0] || 0) + (+p[1] || 0) / 60; }
  function tshort(s) { return String(s || '').replace(/^0(\d)/, '$1'); }
  SZ.hoursList = function (sch, LG) {
    var out = [], days = (sch && sch.days) || [];
    for (var i = 0; i < 7; i++) {
      var x = days[i]; if (!x) continue;
      var j = i; while (j + 1 < 7 && days[j + 1] && days[j + 1].open === x.open && days[j + 1].close === x.close && !!days[j + 1].phone === !!x.phone) j++;
      out.push({ d: (j > i ? DN[LG][i] + ' – ' + DN[LG][j] : DN[LG][i]) + (x.phone ? PH[LG] : ''), h: tshort(x.open) + ' – ' + tshort(x.close) });
      i = j;
    }
    return out;
  };
  SZ.budNow = function () {
    var b = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Budapest' }));
    return { wd: (b.getDay() + 6) % 7, hr: b.getHours() + b.getMinutes() / 60, ymd: b.getFullYear() + '-' + ('0' + (b.getMonth() + 1)).slice(-2) + '-' + ('0' + b.getDate()).slice(-2) };
  };
  SZ.openState = function (sch, now) {
    now = now || SZ.budNow(); var t = sch && sch.days ? sch.days[now.wd] : null;
    var hol = ((sch && sch.closed) || []).filter(function (x) { return x.from && now.ymd >= x.from && now.ymd <= (x.to || x.from); })[0];
    var open = !hol && t && now.hr >= hm(t.open) && now.hr < hm(t.close);
    return { open: !!open, hol: hol || null, until: t ? tshort(t.close).replace(/:00$/, '') : '' };
  };
  SZ.noticeOn = function (n, ymd) { if (!n || !n.on) return false; ymd = ymd || SZ.budNow().ymd; return (!n.from || ymd >= n.from) && (!n.to || ymd <= n.to); };

  /* ---------- szekciók ---------- */
  SZ.sections = function () {
    var main = document.getElementById('main'); if (!main) return [];
    return [].filter.call(main.children, function (s) { return s.tagName === 'SECTION'; }).map(function (s) {
      if (!s.dataset.sec) { var f = s.querySelector('[id]'); s.dataset.sec = s.id || (f ? 'x-' + f.id : 'sec'); }
      return s;
    });
  };
  SZ.applyLayout = function (ly, edit) {
    ly = ly || {}; var main = document.getElementById('main'), secs = SZ.sections(); if (!main) return;
    var order = (ly.order || []).slice(), byKey = {};
    secs.forEach(function (s) { byKey[s.dataset.sec] = s; });
    if (order.length) {
      var seq = order.filter(function (k) { return byKey[k]; });
      secs.forEach(function (s) { if (seq.indexOf(s.dataset.sec) < 0) seq.push(s.dataset.sec); });
      seq.forEach(function (k) { main.appendChild(byKey[k]); });
    }
    var hid = ly.hidden || [];
    secs.forEach(function (s) {
      var h = hid.indexOf(s.dataset.sec) > -1;
      s.hidden = h && !edit; s.classList.toggle('sz-sec-off', h && !!edit);
    });
    document.querySelectorAll('#nav a[href^="#"]').forEach(function (a) { var s = document.getElementById(a.getAttribute('href').slice(1)); a.hidden = !!(s && s.hidden); });
  };

  /* ---------- render utáni lépések ---------- */
  var css = document.createElement('style');
  css.textContent = '.pr-stand{margin:14px 0 0;font-size:.86rem;letter-spacing:.02em;color:var(--ink3,#5b6b6c)}' +
    '.sz-sec-off{position:relative;opacity:.38;filter:grayscale(.7)}' +
    '.sz-sec-off::before{content:"Elrejtett szekció – a látogatók nem látják";position:absolute;z-index:5;left:50%;top:18px;transform:translateX(-50%);background:#111418;color:#fff;font:600 13px/1 system-ui,sans-serif;padding:9px 14px;border-radius:999px;white-space:nowrap}';
  document.head.appendChild(css);

  SZ.post = function (d, LG, SE) {
    var U = d.ui, edit = SE && SE.edit;
    /* árak: nem szövegként szerkeszthetők, hanem az admin Árlistájában */
    document.querySelectorAll('#prices .pgroups [data-p], #prices .pgroups [data-li], #calc .c-row, #calc .c-row [data-p], #svc .pr').forEach(function (e) {
      if (e.matches('#svc .pr')) { var it = d.services.items[+((e.getAttribute('data-p') || '').split('.')[2])]; if (!it || !it._auto) return; }
      e.removeAttribute('data-p'); e.removeAttribute('data-li'); e.removeAttribute('data-i'); e.removeAttribute('contenteditable');
      e.setAttribute('data-price-link', '');
    });
    var top = document.querySelector('#prices .pr-top > div:last-child');
    if (top && d.pricing && d.pricing.updated) {
      var st = top.querySelector('.pr-stand') || top.appendChild(Object.assign(document.createElement('p'), { className: 'pr-stand' }));
      var dt = new Date(d.pricing.updated + 'T12:00:00');
      st.textContent = STAND[LG] + ' ' + (isNaN(dt) ? d.pricing.updated : dt.toLocaleDateString(LOCALE[LG], { month: 'long', year: 'numeric' }));
    }
    /* nyitvatartás */
    var sch = d.schedule;
    if (sch) {
      var hrs = document.querySelector('#conInfo .hrs');
      if (hrs) hrs.innerHTML = SZ.hoursList(sch, LG).map(function (x) { return '<div data-hours-link><span>' + esc(x.d) + '</span><span>' + esc(x.h) + '</span></div>'; }).join('');
      var on = document.querySelector('#heroArt .open-now');
      if (on) {
        var s = SZ.openState(sch);
        on.className = 'open-now' + (s.open ? '' : ' off'); on.setAttribute('data-hours-link', '');
        on.querySelector('b').textContent = s.hol ? U.openHol : s.open ? U.openYes : U.openNo;
        on.querySelector('span').textContent = s.hol ? U.openHolT : s.open ? U.openTill.replace('{h}', s.until) : U.openNext;
      }
    }
    /* értesítősáv időzítése */
    var nt = document.getElementById('notice');
    if (nt && d.notice && !edit && !SZ.noticeOn(d.notice)) nt.hidden = true;
    /* részletes panel: a kezelés ára is az árlistából */
    if (window._openDetail && !window._openDetail._sz) {
      var orig = window._openDetail;
      window._openDetail = function (kind, key, noHash) {
        var r = orig.apply(this, arguments);
        if (kind === 't') { var it = (window._d.services.items || []).filter(function (x) { return x.key === key; })[0], p = document.querySelector('#drawer .price'); if (it && it._auto && p) { var tn = [].filter.call(p.childNodes, function (n) { return n.nodeType === 3; }).pop(); if (tn) tn.nodeValue = it.price; } }
        return r;
      };
      window._openDetail._sz = 1;
    }
    SZ.applyLayout(d.layout, edit);
  };

  /* ---------- bemutató: helyben gyűjtött kattintások ---------- */
  (function () {
    if (/[?&](edit|demo)\b/.test(location.search)) return;
    var K = 'sz-demo-events';
    function add(type, extra) { try { var a = JSON.parse(localStorage.getItem(K) || '[]'); a.push(Object.assign({ t: Date.now(), type: type, lang: window._lang || 'de' }, extra || {})); localStorage.setItem(K, JSON.stringify(a.slice(-400))); } catch (e) { } }
    var r = document.referrer || '', src = !r || /localhost|127\.0\.0\.1|github\.io|tisztalapweb/.test(r) ? 'direkt' : /google\./.test(r) ? 'google' : /facebook\.|fb\.|instagram\./.test(r) ? 'facebook' : 'egyeb';
    add('view', { src: src, mobile: matchMedia('(max-width:700px)').matches });
    document.addEventListener('click', function (e) {
      var o = e.target.closest && e.target.closest('[data-open]'); if (o) { add('detail', { key: o.dataset.open }); return; }
      var a = e.target.closest && e.target.closest('a,button'); if (!a) return; var h = a.getAttribute('href') || '';
      if (/^tel:/.test(h)) add('phone', { nr: h.slice(4) });
      else if (/wa\.me/.test(h)) add('whatsapp');
      else if (/^mailto:/.test(h)) add('email');
      else if (/google\.[a-z.]+\/maps/.test(h)) add('route');
      else if (a.id === 'cGo') add('calc');
      else if (a.matches('#langs button[data-lang]')) add('lang', { to: a.dataset.lang });
    }, true);
    document.addEventListener('submit', function (e) { if (e.target.matches && e.target.matches('form[data-se-form]')) add('form'); }, true);
  })();
})();
