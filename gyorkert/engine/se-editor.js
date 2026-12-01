/* Site Engine – vizuális szerkesztő (oldal.html?edit)
   Kattints egy szövegre és írd át; képre kattintva cserélheted; a listaelemeknél a felugró
   eszköztárral lehet sorrendet változtatni, új elemet hozzáadni vagy törölni. */
(function () {
  var SE = window.SE, C = SE.config, S = SE.site, root = document.documentElement;
  var sb = null, dirty = false, user = null, DATA = SE.data, DEMO = !!SE.demo;
  var A = S.accent || '#7cc4a4';

  /* ---------- stílusok ---------- */
  var css = document.createElement('style');
  css.textContent = [
    ':root{--se-a:' + A + '}',
    'html.se-edit{scroll-padding-top:130px}html.se-edit body{padding-top:58px}',
    '.se-bar{position:fixed;top:0;left:0;right:0;z-index:2147483000;height:58px;background:#111418;color:#fff;display:flex;align-items:center;gap:12px;padding:0 18px;font:500 14px system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35)}',
    '.se-bar .n{font-weight:800;letter-spacing:.01em}',
    '.se-bar .t{margin-right:auto;color:rgba(255,255,255,.6)}.se-bar .t b{color:var(--se-a);font-weight:700}',
    '.se-bar button,.se-bar a,.se-tb button,.se-login button{font:700 13px system-ui,sans-serif;border-radius:999px;padding:9px 16px;cursor:pointer;border:1px solid rgba(255,255,255,.3);background:transparent;color:#fff;text-decoration:none;transition:transform .2s,background .2s}',
    '.se-bar button:hover,.se-bar a:hover{transform:translateY(-1px)}',
    '.se-bar .save{background:var(--se-a);border-color:var(--se-a);color:#111}',
    '.se-bar .save:disabled{opacity:.4;transform:none;cursor:default}',
    '.se-st{font-size:13px;color:rgba(255,255,255,.55)}.se-st.dirty{color:#f2c86b;font-weight:700}',
    'html.se-edit [data-rv],html.se-edit .rv{opacity:1!important;transform:none!important}',
    'html.se-edit:not(.se-prev) [data-p]{outline:1.5px dashed transparent;outline-offset:4px;border-radius:3px;cursor:text;transition:outline-color .2s,background .2s}',
    'html.se-edit:not(.se-prev) [data-p]:hover{outline-color:var(--se-a)}',
    'html.se-edit:not(.se-prev) [data-p]:focus{outline:2px solid var(--se-a);background:color-mix(in srgb,var(--se-a) 14%,transparent)}',
    'html.se-edit:not(.se-prev) img[data-pi]{cursor:pointer;outline:2px dashed transparent;outline-offset:-2px;transition:filter .2s}',
    'html.se-edit:not(.se-prev) img[data-pi]:hover{filter:brightness(.8);outline-color:var(--se-a)}',
    '.se-tb{position:absolute;z-index:2147482000;display:none;gap:4px;background:#111418;padding:5px;border-radius:999px;box-shadow:0 10px 30px rgba(0,0,0,.4)}',
    '.se-tb.on{display:flex}.se-tb button{padding:6px 11px;border:0;background:rgba(255,255,255,.08)}',
    '.se-tb button:hover{background:var(--se-a);color:#111}.se-tb button.del:hover{background:#c0533d;color:#fff}',
    '.se-add{display:grid;place-items:center;min-height:140px;border:2px dashed currentColor;opacity:.6;border-radius:14px;font:700 15px system-ui,sans-serif;cursor:pointer;text-align:center;padding:10px}',
    '.se-add:hover{opacity:1}',
    '.se-toast{position:fixed;left:50%;bottom:26px;transform:translate(-50%,30px);background:#111418;color:#fff;padding:12px 22px;border-radius:999px;opacity:0;transition:opacity .3s,transform .3s;z-index:2147483001;font:500 14px system-ui,sans-serif;pointer-events:none}',
    '.se-toast.show{opacity:1;transform:translate(-50%,0)}.se-toast.bad{background:#b4432f}',
    '.se-login{position:fixed;inset:0;z-index:2147483002;background:rgba(10,12,15,.86);backdrop-filter:blur(8px);display:grid;place-items:center;padding:20px}',
    '.se-login form{background:#fff;color:#16191d;border-radius:20px;padding:34px 30px;width:min(380px,100%);font:400 15px system-ui,sans-serif;box-shadow:0 40px 80px -30px rgba(0,0,0,.7)}',
    '.se-login img{max-height:64px;max-width:200px;display:block;margin:0 auto 10px}',
    '.se-login h2{font:800 1.35rem system-ui,sans-serif;text-align:center;margin:0 0 4px}.se-login p{text-align:center;color:#666;margin:0 0 14px;font-size:14px}',
    '.se-login label{display:block;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#555;margin:14px 0 6px}',
    '.se-login input{width:100%;box-sizing:border-box;background:#f4f5f7;border:1px solid #d6d9de;border-radius:10px;padding:11px 12px;font:inherit}',
    '.se-login button{width:100%;margin-top:18px;background:#111418;color:#fff;padding:12px}',
    '.se-login .err{color:#b4432f;font-size:14px;min-height:1.2em;margin-top:10px}',
    '.se-bar .ic{font-size:18px;line-height:1;padding:7px 12px}.se-bar .ic:disabled{opacity:.35;transform:none;cursor:default}',
    '.se-colors{position:fixed;top:66px;right:14px;z-index:2147483001;width:min(320px,calc(100vw - 28px));background:#fff;color:#16191d;border-radius:16px;padding:16px 16px 12px;box-shadow:0 24px 60px -20px rgba(0,0,0,.55);font:400 14px system-ui,sans-serif}',
    '.se-colors b{font-size:16px}.se-colors p{margin:4px 0 10px;color:#666;font-size:13px}',
    '.se-colors label{display:grid;grid-template-columns:40px 1fr auto;align-items:center;gap:10px;padding:7px 0;border-top:1px solid #eee}',
    '.se-colors input{width:40px;height:32px;padding:0;border:1px solid #ccc;border-radius:8px;background:none;cursor:pointer}',
    '.se-colors label button{border:0;background:#f1f2f4;border-radius:8px;padding:6px 9px;cursor:pointer;font-size:15px}',
    '.se-colors .done{margin-top:10px;width:100%;border:0;background:#111418;color:#fff;border-radius:10px;padding:10px;font:700 14px system-ui,sans-serif;cursor:pointer}',
    '@media(max-width:760px){.se-bar .t,.se-bar .n,.se-bar .se-st,#seadm{display:none}.se-bar{gap:5px;padding:0 8px;overflow-x:auto}.se-bar button,.se-bar a{padding:8px 10px;flex:none}.se-bar .ic{padding:7px 10px}}'
  ].join('\n');
  document.head.appendChild(css);
  root.classList.add('se-edit');

  /* ---------- segédek ---------- */
  function el(tag, attrs, html) { var e = document.createElement(tag); for (var k in attrs || {}) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }
  var getP = SE.get, clone = SE.clone;
  function setP(o, p, v) { var ks = p.split('.'), last = ks.pop(); ks.reduce(function (a, k) { return a[k]; }, o)[last] = v; }
  var toastEl = el('div', { 'class': 'se-toast', role: 'status' }); document.body.appendChild(toastEl);
  function toast(m, bad) { toastEl.textContent = m; toastEl.className = 'se-toast show' + (bad ? ' bad' : ''); clearTimeout(toastEl._t); toastEl._t = setTimeout(function () { toastEl.className = 'se-toast'; }, 3000); }
  var home = location.pathname.split('/').pop() || 'index.html';

  /* ---------- felső sáv ---------- */
  var bar = el('div', { 'class': 'se-bar' },
    '<span class="n">' + SE.esc(S.name) + '</span>' +
    (DEMO ? '<span class="t"><b>Bemutató szerkesztő</b> · kattintson bármelyik szövegre vagy képre – a változások nem mentődnek</span>' : '<span class="t"><b>Szerkesztő mód</b> · kattintson bármelyik szövegre vagy képre</span>') +
    '<span class="se-st" id="sest">Minden mentve</span>' +
    '<button type="button" class="ic" id="seundo" title="Visszavonás (Ctrl+Z)" aria-label="Visszavonás" disabled>↶</button>' +
    '<button type="button" class="ic" id="seredo" title="Újra (Ctrl+Y)" aria-label="Újra" disabled>↷</button>' +
    (S.themeFields ? '<button type="button" id="secol">Színek</button>' : '') +
    '<a href="' + SE.dir('admin/') + (DEMO ? '?demo' : '') + '" id="seadm">Admin</a>' +
    '<button type="button" id="seprev">Előnézet</button>' +
    '<button type="button" class="save" id="sesave" disabled>Mentés</button>' +
    '<button type="button" id="seout">Kilépés</button>');
  document.body.appendChild(bar);
  function setDirty(v) { dirty = v; document.getElementById('sesave').disabled = !v; var s = document.getElementById('sest'); s.textContent = v ? 'Nem mentett változások' : 'Minden mentve'; s.className = 'se-st' + (v ? ' dirty' : ''); }

  /* ---------- visszavonás / újra ---------- */
  var hist = [], hi = -1, snapT = null, undoB = document.getElementById('seundo'), redoB = document.getElementById('seredo');
  function updHist() { undoB.disabled = hi <= 0; redoB.disabled = hi >= hist.length - 1; }
  function resetHist() { hist = [clone(DATA)]; hi = 0; updHist(); }
  function snap() {
    clearTimeout(snapT); if (!hist.length) return;
    var j = JSON.stringify(DATA); if (JSON.stringify(hist[hi]) === j) return;
    hist = hist.slice(0, hi + 1); hist.push(JSON.parse(j)); if (hist.length > 80) hist.shift(); hi = hist.length - 1; updHist();
  }
  function snapLater() { clearTimeout(snapT); snapT = setTimeout(snap, 600); }
  function go(d) {
    snap(); var n = hi + d; if (n < 0 || n >= hist.length) return;
    hi = n; if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    DATA = clone(hist[hi]); rerender(); setDirty(true); updHist(); refreshColors();
    toast(d < 0 ? 'Visszavonva' : 'Újra alkalmazva');
  }
  undoB.addEventListener('click', function () { go(-1); });
  redoB.addEventListener('click', function () { go(1); });
  addEventListener('keydown', function (e) {
    if (!(e.ctrlKey || e.metaKey)) return; var k = e.key.toLowerCase();
    if (k === 'z' && !e.shiftKey) { e.preventDefault(); go(-1); }
    else if (k === 'y' || (k === 'z' && e.shiftKey)) { e.preventDefault(); go(1); }
  });

  /* ---------- színek ---------- */
  var colPanel = null;
  function themeOf() { if (!DATA.theme || typeof DATA.theme !== 'object') DATA.theme = {}; return DATA.theme; }
  function refreshColors() {
    if (!colPanel) return;
    colPanel.querySelectorAll('input[data-k]').forEach(function (i) { var f = S.themeFields.find(function (x) { return x.key === i.dataset.k; }); i.value = (DATA.theme && DATA.theme[f.key]) || f.def; });
  }
  function toggleColors() {
    if (colPanel) { colPanel.remove(); colPanel = null; return; }
    colPanel = el('div', { 'class': 'se-colors', role: 'dialog', 'aria-label': 'Színek' },
      '<b>Színek</b><p>Az új szín azonnal látszik az oldalon.</p>' + S.themeFields.map(function (f) {
        return '<label><input type="color" data-k="' + f.key + '"><span>' + SE.esc(f.label) + '</span><button type="button" data-r="' + f.key + '" title="Eredeti szín">↺</button></label>';
      }).join('') + '<button type="button" class="done">Kész</button>');
    document.body.appendChild(colPanel); refreshColors();
    colPanel.addEventListener('input', function (e) { var i = e.target.closest('input[data-k]'); if (!i) return; themeOf()[i.dataset.k] = i.value; SE.applyTheme(DATA.theme); setDirty(true); snapLater(); });
    colPanel.addEventListener('click', function (e) {
      var r = e.target.closest('button[data-r]');
      if (r) { delete themeOf()[r.dataset.r]; SE.applyTheme(DATA.theme); refreshColors(); setDirty(true); snap(); }
      if (e.target.closest('.done')) toggleColors();
    });
  }
  if (S.themeFields) document.getElementById('secol').addEventListener('click', toggleColors);

  /* ---------- szerkeszthetővé tétel ---------- */
  function serialize(node) {
    var out = ''; node.childNodes.forEach(function (n) {
      if (n.nodeType === 3) out += n.nodeValue;
      else if (n.nodeName === 'EM' || n.nodeName === 'I') out += '*' + n.textContent + '*';
      else if (n.nodeName === 'BR') out += ' ';
      else out += serialize(n);
    }); return out.replace(/\*\*/g, '').replace(/\s+/g, ' ');
  }
  function enable() {
    var prev = root.classList.contains('se-prev');
    document.querySelectorAll('[data-p]').forEach(function (e) {
      if (prev) { e.removeAttribute('contenteditable'); return; }
      e.setAttribute('contenteditable', e.hasAttribute('data-em') ? 'true' : 'plaintext-only');
      e.setAttribute('spellcheck', 'true');
      if (e._se) return; e._se = 1;
      var multi = e.hasAttribute('data-ml');
      e.addEventListener('input', function () {
        var v = e.hasAttribute('data-em') ? serialize(e) : (multi ? e.innerText : e.textContent.replace(/\s+/g, ' '));
        setP(DATA, e.getAttribute('data-p'), v); setDirty(true); snapLater();
      });
      e.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && !multi) { ev.preventDefault(); e.blur(); } if (ev.key === 'Escape') e.blur(); });
      e.addEventListener('paste', function (ev) { ev.preventDefault(); var t = (ev.clipboardData || window.clipboardData).getData('text/plain'); if (!multi) t = t.replace(/\s+/g, ' '); document.execCommand('insertText', false, t); });
      e.addEventListener('blur', function () { if (e.hasAttribute('data-em')) e.innerHTML = SE.em(getP(DATA, e.getAttribute('data-p')) || ''); });
    });
    document.querySelectorAll('[data-gallery]').forEach(function (g) {
      var old = g.querySelector('.se-add'); if (prev) { if (old) old.remove(); return; } if (old) return;
      var add = el('figure', { 'class': 'se-add', tabindex: '0', role: 'button' }, '+ Új képek<br>feltöltése');
      add.addEventListener('click', function (e) { e.stopPropagation(); pickFiles(true, function (files) { uploadMany(files, g.getAttribute('data-gallery')); }); });
      g.appendChild(add);
    });
  }
  /* az oldal saját, tetejére tapadó fejléce kerüljön a szerkesztősáv alá */
  function offsetSticky() {
    [].forEach.call(document.querySelectorAll('body > *, body > * > *'), function (el) {
      if (el._seTop || /(^|\s)se-/.test(el.className && el.className.baseVal == null ? el.className : '')) return;
      var cs = getComputedStyle(el);
      if ((cs.position === 'sticky' || cs.position === 'fixed') && parseFloat(cs.top) === 0 && cs.bottom === 'auto') { el.style.top = '58px'; el._seTop = 1; }
    });
  }
  SE.afterRender = function () { DATA = SE.data; enable(); offsetSticky(); };
  setTimeout(offsetSticky, 0);
  function rerender() { var y = scrollY; SE.render(DATA); scrollTo(0, y); }

  document.addEventListener('click', function (e) {
    if (root.classList.contains('se-prev')) return;
    var a = e.target.closest('a'); if (a && !a.closest('.se-bar') && (a.querySelector('[data-p]') || a.hasAttribute('data-p') || /^(tel|mailto):/.test(a.getAttribute('href') || ''))) e.preventDefault();
  }, true);
  document.addEventListener('submit', function (e) { if (e.target.closest('form[data-se-form]')) e.preventDefault(); }, true);

  /* ---------- képek ---------- */
  function pickFiles(multi, cb) { var f = el('input', { type: 'file', accept: 'image/*' }); if (multi) f.multiple = true; f.style.display = 'none'; document.body.appendChild(f); f.addEventListener('change', function () { cb([].slice.call(f.files)); f.remove(); }); f.click(); }
  function resize(fl) { return new Promise(function (res, rej) { var img = new Image(); img.onload = function () { var m = 1800, w = img.naturalWidth, h = img.naturalHeight, s = Math.min(1, m / Math.max(w, h)); var c = document.createElement('canvas'); c.width = Math.round(w * s); c.height = Math.round(h * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); c.toBlob(function (b) { URL.revokeObjectURL(img.src); b ? res(b) : rej(new Error('nem sikerült feldolgozni')); }, 'image/jpeg', .86); }; img.onerror = function () { rej(new Error('nem olvasható képfájl')); }; img.src = URL.createObjectURL(fl); }); }
  function upload(fl) {
    if (DEMO) return resize(fl).then(function (blob) { return URL.createObjectURL(blob); }); /* bemutató: csak helyben jelenik meg */
    return resize(fl).then(function (blob) {
      var name = S.id + '/uploads/' + Date.now() + '-' + fl.name.toLowerCase().replace(/\.[^.]+$/, '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').slice(0, 40) + '.jpg';
      return sb.storage.from(C.bucket).upload(name, blob, { contentType: 'image/jpeg' }).then(function (r) { if (r.error) throw r.error; return sb.storage.from(C.bucket).getPublicUrl(name).data.publicUrl; });
    });
  }
  function replaceImg(img) {
    pickFiles(false, function (fs) {
      if (!fs[0]) return; toast('Kép feltöltése…');
      upload(fs[0]).then(function (url) { setP(DATA, img.getAttribute('data-pi'), url); img.src = url; setDirty(true); snap(); toast('Kép kicserélve – ne felejtse el menteni!'); })
        .catch(function (e) { toast('Hiba a feltöltésnél: ' + e.message, 1); });
    });
  }
  function altPath(p) { return /\.(src|img)$/.test(p) ? p.replace(/\.(src|img)$/, '.alt') : p + 'Alt'; }
  function editAlt(img) { var p = altPath(img.getAttribute('data-pi')); var v = prompt('Mi látható a képen? (a Google és a gyengénlátók ezt olvassák)', getP(DATA, p) || ''); if (v != null) { setP(DATA, p, v); img.alt = v; setDirty(true); snap(); } }
  function uploadMany(files, list) {
    files = files.filter(function (f) { return /^image\//.test(f.type); }); if (!files.length) return; var n = 0, arr = getP(DATA, list);
    toast('Feltöltés: 0/' + files.length + '…');
    files.reduce(function (p, f) { return p.then(function () { return upload(f).then(function (url) { arr.push({ src: url, alt: '' }); n++; toast('Feltöltés: ' + n + '/' + files.length + '…'); }); }); }, Promise.resolve())
      .then(function () { rerender(); setDirty(true); snap(); toast(n + ' kép hozzáadva – ne felejtse el menteni!'); })
      .catch(function (e) { if (n) { rerender(); setDirty(true); } toast('Hiba a feltöltésnél: ' + e.message, 1); });
  }
  document.addEventListener('click', function (e) {
    if (root.classList.contains('se-prev') || !user) return;
    var img = e.target.closest('img[data-pi]'); if (!img || e.target.closest('.se-tb')) return;
    e.preventDefault(); e.stopPropagation(); replaceImg(img);
  }, true);

  /* ---------- lebegő eszköztár ---------- */
  var tb = el('div', { 'class': 'se-tb' }); document.body.appendChild(tb);
  var cur = null, curImg = null, hideT = null;
  function blankLike(v) {
    if (typeof v === 'string') return 'Új elem';
    var o = clone(v); (function walk(x) { for (var k in x) { if (typeof x[k] === 'string' && !/^(img|src|icon|href)$/.test(k)) x[k] = k === 'alt' ? '' : 'Új szöveg'; else if (x[k] && typeof x[k] === 'object') walk(x[k]); } })(o); return o;
  }
  function listOf(item) { return getP(DATA, item.getAttribute('data-li')); }
  function isHoriz(item) { var sib = item.parentElement && [].filter.call(item.parentElement.children, function (c) { return c.hasAttribute('data-li'); }); if (!sib || sib.length < 2) return false; return Math.abs(sib[0].getBoundingClientRect().top - sib[1].getBoundingClientRect().top) < 8; }
  function act(kind) {
    if (kind === 'img') return replaceImg(curImg);
    if (kind === 'alt') return editAlt(curImg);
    var arr = listOf(cur), i = +cur.getAttribute('data-i');
    if (kind === 'up' && i > 0) arr.splice(i - 1, 0, arr.splice(i, 1)[0]);
    else if (kind === 'down' && i < arr.length - 1) arr.splice(i + 1, 0, arr.splice(i, 1)[0]);
    else if (kind === 'add') arr.splice(i + 1, 0, blankLike(arr[i]));
    else if (kind === 'del') { if (arr.length <= 1) return toast('Az utolsó elemet nem lehet törölni', 1); if (!confirm('Biztosan törlöd ezt az elemet?')) return; arr.splice(i, 1); }
    else return;
    hide(); rerender(); setDirty(true); snap();
  }
  tb.addEventListener('mousedown', function (e) { e.preventDefault(); });
  tb.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { e.stopPropagation(); act(b.dataset.a); } });
  tb.addEventListener('mouseenter', function () { clearTimeout(hideT); });
  tb.addEventListener('mouseleave', function () { hideT = setTimeout(hide, 250); });
  function hide() { tb.classList.remove('on'); cur = curImg = null; }
  function show(item, img) {
    cur = item; curImg = img; var h = '';
    if (img) h += '<button data-a="img">Kép cseréje</button><button data-a="alt">Leírás</button>';
    if (item) {
      var arr = listOf(item) || [], i = +item.getAttribute('data-i'), hz = isHoriz(item);
      if (i > 0) h += '<button data-a="up" title="Előrébb">' + (hz ? '←' : '↑') + '</button>';
      if (i < arr.length - 1) h += '<button data-a="down" title="Hátrébb">' + (hz ? '→' : '↓') + '</button>';
      h += '<button data-a="add" title="Új elem utána">+ Új</button><button data-a="del" class="del" title="Törlés">×</button>';
    }
    tb.innerHTML = h;
    var r = (item || img).getBoundingClientRect(); tb.classList.add('on');
    var x = Math.min(scrollX + r.right - tb.offsetWidth, scrollX + innerWidth - tb.offsetWidth - 8);
    /* fölé tesszük; ha ott nincs hely (pl. a fejléc menüpontjai a szerkesztősáv alatt), akkor alá, hogy ne takarja az elemet */
    var above = r.top - tb.offsetHeight - 6;
    tb.style.left = Math.max(8, x) + 'px'; tb.style.top = scrollY + (above >= 64 ? above : r.bottom + 6) + 'px';
  }
  document.addEventListener('mouseover', function (e) {
    if (root.classList.contains('se-prev') || !user || e.target.closest('.se-tb')) return;
    var item = e.target.closest('[data-li]'), img = e.target.closest('img[data-pi]');
    if (!item && !img) { clearTimeout(hideT); hideT = setTimeout(hide, 350); return; }
    clearTimeout(hideT); if (item !== cur || img !== curImg) show(item, img);
  });

  /* ---------- mentés, előnézet, kilépés ---------- */
  function save() {
    if (DEMO) { toast('Bemutató módban a mentés ki van kapcsolva. Élesben ezzel a gombbal azonnal frissül az oldal.'); return; }
    var b = document.getElementById('sesave'); b.disabled = true; b.textContent = 'Mentés…';
    sb.from(C.table).upsert({ id: S.id, data: DATA, updated_at: new Date().toISOString() }).then(function (r) {
      b.textContent = 'Mentés';
      if (r.error) { b.disabled = false; return toast('Mentés sikertelen: ' + r.error.message, 1); }
      setDirty(false); toast('Elmentve – a látogatók már az új tartalmat látják');
    });
  }
  document.getElementById('sesave').addEventListener('click', save);
  document.getElementById('seprev').addEventListener('click', function () {
    var on = root.classList.toggle('se-prev'); this.textContent = on ? 'Szerkesztés' : 'Előnézet'; hide(); enable();
  });
  document.getElementById('seout').addEventListener('click', function () {
    if (dirty && !DEMO && !confirm('Van nem mentett változás. Biztosan kilépsz?')) return;
    dirty = false; (sb ? sb.auth.signOut() : Promise.resolve()).then(function () { location.href = home; });
  });
  addEventListener('keydown', function (e) { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); if (dirty) save(); } });
  addEventListener('beforeunload', function (e) { if (dirty && !DEMO) { e.preventDefault(); e.returnValue = ''; } });

  /* ---------- bejelentkezés és betöltés ---------- */
  function start(u) {
    user = u; var lg = document.querySelector('.se-login'); if (lg) lg.remove();
    sb.from(C.table).select('data').eq('id', S.id).maybeSingle().then(function (r) {
      if (r.error) return toast('Betöltési hiba: ' + r.error.message, 1);
      SE.render(SE.merge(r.data && r.data.data)); resetHist();
      if (!(r.data && r.data.data)) { setDirty(true); toast('Az oldal még nincs elmentve az adatbázisba – nyomj egyszer a Mentésre!'); }
    });
  }
  function login() {
    var w = el('div', { 'class': 'se-login' },
      '<form>' + (S.logo ? '<img src="' + SE.esc(S.logo) + '" alt="">' : '') + '<h2>Szerkesztő belépés</h2><p>' + SE.esc(S.name) + '</p>' +
      '<label for="seem">E-mail</label><input type="email" id="seem" autocomplete="username" required>' +
      '<label for="sepw">Jelszó</label><input type="password" id="sepw" autocomplete="current-password" required>' +
      '<div class="err" role="alert"></div><button>Belépés</button></form>');
    document.body.appendChild(w); w.querySelector('#seem').focus();
    w.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault(); var btn = w.querySelector('button'), err = w.querySelector('.err'); btn.disabled = true; err.textContent = '';
      sb.auth.signInWithPassword({ email: w.querySelector('#seem').value.trim(), password: w.querySelector('#sepw').value }).then(function (r) {
        btn.disabled = false;
        if (r.error) { err.textContent = r.error.message === 'Invalid login credentials' ? 'Hibás e-mail cím vagy jelszó.' : r.error.message; return; }
        start(r.data.user);
      });
    });
  }
  if (DEMO) {
    user = { demo: true }; enable(); resetHist();
    setTimeout(function () { toast('Próbálja ki: kattintson egy szövegre és írja át, vagy egy képre a cseréhez.'); }, 400);
    return;
  }
  var s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
  s.onload = function () { sb = supabase.createClient(C.supabaseUrl, C.supabaseAnonKey); sb.auth.getSession().then(function (r) { if (r.data.session) start(r.data.session.user); else login(); }); };
  s.onerror = function () { toast('Nem sikerült betölteni a szerkesztőt – van internetkapcsolat?', 1); };
  document.head.appendChild(s);
  enable();
})();
