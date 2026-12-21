/* Site Engine – a Smile Zentrum SAJÁT példánya (a közös engine/se-core.js-ből, 2026-12-21).
   Eltérés: ugyanebből a mappából tölti a profi szerkesztőt (se-editor.js), és bemutató módban
   (?demo szerkesztő, ?minta előnézet) a böngészőben mentett bemutató-tartalmat mutatja (localStorage „sz-demo-data”).
   A tools/sync-engine.mjs ezt a fájlt NEM írja felül.
   Eredeti leírás: Site Engine – közös futtató minden demó oldalhoz.
   Az oldal előtte definiálja: window.SE_SITE = { id, name, logo, accent, defaults, render(data) }.
   Konvenciók a render() kimenetében (ezekre épül a vizuális szerkesztő):
     data-p="utvonal"         szerkeszthető szöveg   (data-em: *csillag* = kiemelt <em>)
     data-pi="utvonal.img"    cserélhető kép          (alt: ugyanaz az út .alt végződéssel)
     data-li="lista" data-i   listaelem (sorrend, új, törlés)
     data-gallery="lista"     galéria konténer (új képek feltöltése csempe)
     form[data-se-form]       kapcsolati űrlap -> site_messages tábla (name, contact, message mezők) */
(function () {
  var C = window.SE_CONFIG, S = window.SE_SITE;
  var src0 = document.currentScript && document.currentScript.src || '';
  var base = src0.replace(/[?#].*$/, '').replace(/[^/]*$/, '');
  var ver = (src0.match(/\?v=[^&#]*/) || [''])[0]; /* gyorsítótár-törlő verzió, a publish.mjs teszi rá */
  var DEMO = !S.production && /[?&]demo\b/.test(location.search); /* bemutató szerkesztő: belépés és mentés nélkül (éles oldalon kikapcsolva) */
  var EDIT = DEMO || /[?&]edit\b/.test(location.search);
  var SE = window.SE = { site: S, config: C, edit: EDIT, demo: DEMO, base: base };
  /* űrlap-üzenetek: SE_SITE.msgs felülírja (pl. német nyelvű oldalon) */
  var MSG0 = { missing: 'Kérjük, töltse ki a nevet, az elérhetőséget és az üzenetet.', sending: 'Küldés…', ok: 'Köszönjük! Üzenetét megkaptuk, hamarosan jelentkezünk.', err: 'Nem sikerült elküldeni. Kérjük, hívjon minket telefonon.' };
  var MSG = function (k) { return (S.msgs && S.msgs[k]) || MSG0[k]; };
  /* admin link a verzióval: kiadás után a böngésző nem a korábban tárolt admin oldalt mutatja */
  SE.adm = function (demo) { var q = (demo ? ['demo'] : []).concat(ver ? [ver.slice(1)] : []); return SE.dir('admin/') + (q.length ? '?' + q.join('&') : ''); };
  /* mappára mutató link: helyi fájlként (file://) megnyitva kell az index.html is, különben a böngésző a mappa listáját mutatja */
  SE.dir = function (p) { return location.protocol === 'file:' ? p + 'index.html' : p; };

  /* ---------- segédek a render()-hez ---------- */
  SE.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  SE.em = function (s) { return SE.esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>'); };
  SE.T = function (tag, path, val, cls, isEm, extra) { return '<' + tag + (cls ? ' class="' + cls + '"' : '') + ' data-p="' + path + '"' + (isEm ? ' data-em' : '') + (extra ? ' ' + extra : '') + '>' + (isEm ? SE.em(val) : SE.esc(val)) + '</' + tag + '>'; };
  SE.LI = function (list, i) { return ' data-li="' + list + '" data-i="' + i + '"'; };
  SE.IMG = function (path, src, alt, extra) { return '<img src="' + SE.esc(src) + '" alt="' + SE.esc(alt) + '" data-pi="' + path + '"' + (extra ? ' ' + extra : ' loading="lazy"') + '>'; };
  SE.tel = function (n) { return 'tel:' + String(n || '').replace(/[^\d+]/g, ''); };
  SE.get = function (o, p) { return p.split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, o); };
  SE.clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  SE.merge = function (d) { var o = SE.clone(S.defaults); if (d) for (var k in d) if (d[k] != null) o[k] = d[k]; return o; };

  /* színtéma: data.theme kulcsai --t-<kulcs> CSS változóként kerülnek az oldalra */
  SE.applyTheme = function (th) {
    th = th || {}; var r = document.documentElement.style;
    (S.themeFields || []).forEach(function (f) { if (th[f.key]) r.setProperty('--t-' + f.key, th[f.key]); else r.removeProperty('--t-' + f.key); });
  };
  SE.render = function (data) {
    SE.data = data;
    SE.applyTheme(data.theme);
    S.render(data, SE);
    bindForms();
    if (SE.afterRender) SE.afterRender();
  };

  /* ---------- kapcsolati űrlap ---------- */
  function bindForms() {
    document.querySelectorAll('form[data-se-form]').forEach(function (f) {
      if (f._se) return; f._se = 1;
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        if (EDIT && !DEMO) return; /* valódi szerkesztésnél nem küldünk, bemutatóban igen */
        var st = f.querySelector('.se-form-status') || f.appendChild(Object.assign(document.createElement('p'), { className: 'se-form-status' }));
        var v = function (n) { var x = f.querySelector('[name="' + n + '"]'); return x ? x.value.trim() : ''; };
        if (f.querySelector('[name="website"]') && v('website')) return; /* csapda a robotoknak */
        var body = { site_id: S.id, name: v('name'), contact: v('contact'), message: v('message') };
        if (!body.name || body.contact.length < 3 || !body.message) { st.textContent = MSG('missing'); st.dataset.state = 'err'; return; }
        var btn = f.querySelector('button[type="submit"], button:not([type])'); if (btn) btn.disabled = true;
        st.textContent = MSG('sending'); st.dataset.state = '';
        if (S.demoBadge) {
          /* bemutató oldal: az üzenet ebben a böngészőben a bemutató adminban jelenik meg */
          try { var k = 'se-demo-msgs:' + S.id, arr = JSON.parse(localStorage.getItem(k) || '[]'); arr.unshift({ name: body.name, contact: body.contact, message: body.message, created_at: new Date().toISOString() }); localStorage.setItem(k, JSON.stringify(arr.slice(0, 20))); } catch (err) { }
          fetch(C.supabaseUrl + '/rest/v1/' + C.messages, { method: 'POST', headers: { apikey: C.supabaseAnonKey, Authorization: 'Bearer ' + C.supabaseAnonKey, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) }).catch(function () { });
          setTimeout(function () {
            if (btn) btn.disabled = false; f.reset(); st.dataset.state = 'ok';
            st.innerHTML = SE.esc(MSG('ok')) + '<br><small style="font-weight:500">Bemutató: az üzenet már ott van az admin felületen – <a href="' + SE.adm(1) + '" style="color:inherit">nézze meg itt</a>.</small>';
          }, 600);
          return;
        }
        fetch(C.supabaseUrl + '/rest/v1/' + C.messages, {
          method: 'POST',
          headers: { apikey: C.supabaseAnonKey, Authorization: 'Bearer ' + C.supabaseAnonKey, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
          body: JSON.stringify(body)
        }).then(function (r) {
          if (btn) btn.disabled = false;
          if (!r.ok) throw new Error(r.status);
          f.reset(); st.textContent = MSG('ok'); st.dataset.state = 'ok';
        }).catch(function () {
          if (btn) btn.disabled = false;
          st.textContent = MSG('err'); st.dataset.state = 'err';
        });
      });
    });
  }

  /* ---------- indulás ---------- */
  function loadEditor() { var s = document.createElement('script'); s.src = base + 'se-editor.js' + ver; document.body.appendChild(s); }
  function fetchContent() {
    return fetch(C.supabaseUrl + '/rest/v1/' + C.table + '?select=data&id=eq.' + encodeURIComponent(S.id), {
      headers: { apikey: C.supabaseAnonKey, Authorization: 'Bearer ' + C.supabaseAnonKey }
    }).then(function (r) { return r.ok ? r.json() : []; }).then(function (rows) {
      if (rows && rows[0] && rows[0].data) SE.render(SE.merge(rows[0].data));
    }).catch(function () { /* offline: marad az alapértelmezett tartalom */ });
  }
  /* „Próbálja ki a szerkesztést” jelvény a bemutató oldalakon (SE_SITE.demoBadge: true) */
  function demoBadge() {
    if (!S.demoBadge || EDIT) return;
    var st = document.createElement('style');
    st.textContent = '.se-demo-badge{position:fixed;left:16px;bottom:16px;z-index:2147480000;display:flex;align-items:center;gap:10px;background:#111418;color:#fff;font:600 14px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;padding:10px 12px 10px 16px;border-radius:999px;box-shadow:0 12px 30px -10px rgba(0,0,0,.55)}' +
      '.se-demo-badge span{opacity:.75;font-weight:500}.se-demo-badge a{color:#111;background:' + (S.accent || '#7cc4a4') + ';text-decoration:none;padding:7px 12px;border-radius:999px;white-space:nowrap}' +
      '.se-demo-badge a+a{background:rgba(255,255,255,.14);color:#fff}.se-demo-badge button{background:none;border:0;color:#fff;opacity:.6;font-size:18px;cursor:pointer;padding:0 4px}' +
      '@media(max-width:600px){.se-demo-badge{left:10px;right:10px;bottom:74px;justify-content:space-between;padding:8px 8px 8px 14px;font-size:13px}.se-demo-badge span{display:none}}';
    document.head.appendChild(st);
    var b = document.createElement('div'); b.className = 'se-demo-badge'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Bemutató');
    b.innerHTML = '<span>Bemutató oldal ·</span><a href="?demo">Szerkesztés kipróbálása</a><a href="' + SE.adm(1) + '">Admin</a><button type="button" aria-label="Bezárás">×</button>';
    b.querySelector('button').onclick = function () { b.remove(); };
    document.body.appendChild(b);
  }
  /* képnagyító: SE_SITE.zoom = a nagyítható képek CSS-választója (pl. "#gal img"); szerkesztéskor ki van kapcsolva */
  function zoom() {
    if (!S.zoom || EDIT) return;
    var st = document.createElement('style');
    st.textContent = S.zoom + '{cursor:zoom-in}' +
      '.se-lb{position:fixed;inset:0;z-index:2147480500;background:rgba(10,10,12,.94);display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;transition:opacity .3s}' +
      '.se-lb.open{opacity:1;pointer-events:auto}.se-lb img{max-width:92vw;max-height:80vh;object-fit:contain;border-radius:6px;box-shadow:0 30px 80px rgba(0,0,0,.6)}' +
      '.se-lb button{position:absolute;display:grid;place-items:center;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);color:#fff;font:400 28px/1 system-ui,sans-serif;cursor:pointer}' +
      '.se-lb button:hover{background:' + (S.accent || '#888') + '}.se-lb .x{top:18px;right:18px}.se-lb .pv{left:18px;top:50%;margin-top:-25px}.se-lb .nx{right:18px;top:50%;margin-top:-25px}' +
      '.se-lb p{position:absolute;bottom:18px;left:0;right:0;margin:0;text-align:center;color:rgba(255,255,255,.8);font:400 15px/1.4 system-ui,sans-serif;padding:0 20px}' +
      '@media(max-width:600px){.se-lb .pv,.se-lb .nx{top:auto;bottom:56px;margin:0}}';
    document.head.appendChild(st);
    var lb = document.createElement('div'); lb.className = 'se-lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Kép nagyítva');
    lb.innerHTML = '<button class="x" type="button" aria-label="Bezárás">×</button><button class="pv" type="button" aria-label="Előző">‹</button><img alt=""><button class="nx" type="button" aria-label="Következő">›</button><p></p>';
    document.body.appendChild(lb);
    var li = lb.querySelector('img'), lc = lb.querySelector('p'), list = [], cur = 0, ov = '';
    function show(i) { cur = (i + list.length) % list.length; var im = list[cur]; li.src = im.currentSrc || im.src; li.alt = im.alt; lc.textContent = (im.alt ? im.alt + '  ' : '') + '(' + (cur + 1) + '/' + list.length + ')'; }
    function close() { lb.classList.remove('open'); document.documentElement.style.overflow = ov; }
    document.addEventListener('click', function (e) {
      var im = e.target.closest && e.target.closest(S.zoom); if (!im || im.tagName !== 'IMG') return;
      e.preventDefault(); var grp = S.zoom.split(',').filter(function (q) { try { return im.matches(q.trim()); } catch (er) { return false; } })[0] || S.zoom; /* csak az azonos csoport képei lapozhatók */
      list = [].slice.call(document.querySelectorAll(grp)).filter(function (x) { return x.tagName === 'IMG'; });
      var one = list.length < 2; lb.querySelector('.pv').style.display = lb.querySelector('.nx').style.display = one ? 'none' : '';
      show(list.indexOf(im)); ov = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden'; lb.classList.add('open');
    });
    lb.querySelector('.x').onclick = close;
    lb.querySelector('.pv').onclick = function (e) { e.stopPropagation(); show(cur - 1); };
    lb.querySelector('.nx').onclick = function (e) { e.stopPropagation(); show(cur + 1); };
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    addEventListener('keydown', function (e) { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
    var tx = 0; lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50 && list.length > 1) show(cur + (dx < 0 ? 1 : -1)); }, { passive: true });
  }
  /* kattintásszámláló: csak a nyilvános bemutatókon; névtelen (cég, telefon-e, mikor). Saját eszköz kizárása: egyszer megnyitni ?sajat végződéssel. */
  (function () {
    if (!S.demoBadge || S.production || location.protocol !== 'https:' || /^(localhost|127\.)/.test(location.hostname) || navigator.webdriver) return;
    try {
      if (/[?&]sajat\b/.test(location.search)) localStorage.setItem('se-sajat', '1');
      if (localStorage.getItem('se-sajat')) return;
    } catch (e) { }
    var kind = DEMO ? 'szerkeszto' : 'oldal', key = 'se-latta:' + S.id + ':' + kind, t = 0;
    function send() {
      try { if (Date.now() - Number(localStorage.getItem(key) || 0) < 18e5) return; localStorage.setItem(key, Date.now()); } catch (e) { }
      fetch(C.supabaseUrl + '/rest/v1/site_visits', { method: 'POST', keepalive: true, headers: { apikey: C.supabaseAnonKey, Authorization: 'Bearer ' + C.supabaseAnonKey, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify({ site_id: S.id, kind: kind, mobile: matchMedia('(max-width:700px)').matches }) }).catch(function () { });
    }
    /* 4 másodperc látható oldal után számít, hogy a levélszűrő robotok kiessenek */
    function arm() { clearTimeout(t); if (document.visibilityState === 'visible') t = setTimeout(send, 4000); }
    document.addEventListener('visibilitychange', arm); arm();
  })();
  /* bemutató-tartalom ebben a böngészőben (admin és szerkesztő „mentése” bemutató módban) */
  SE.local = function () { try { var j = localStorage.getItem('sz-demo-data'); return j ? JSON.parse(j) : null; } catch (e) { return null; } };
  var MINTA = !S.production && /[?&]minta\b/.test(location.search);
  function boot() {
    var loc = (DEMO || MINTA) && SE.local();
    if (loc) { SE.render(SE.merge(loc)); if (DEMO) loadEditor(); else { demoBadge(); zoom(); } return; }
    SE.render(SE.merge(null)); /* azonnal az alapértelmezett tartalom, nincs villogás */
    if (DEMO) { fetchContent().then(loadEditor); return; }
    if (EDIT) { loadEditor(); return; }
    fetchContent(); demoBadge(); zoom();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
