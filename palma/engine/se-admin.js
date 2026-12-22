/* Site Engine – admin felület (oldal/admin/)
   Előtte: se-config.js, (opcionálisan ../content.js -> window.SE_DEFAULTS), és
   window.SE_ADMIN = { id, name, accent, logo, home: '../' } */
(function () {
  var C = window.SE_CONFIG, A = window.SE_ADMIN, sb = null, user = null, msgs = [], filter = 'all';
  var acc = A.accent || '#7cc4a4', home = A.home || '../';
  /* a kiemelő színen fekete vagy fehér felirat olvasható jobban */
  var accT = (function (h) { h = String(h).replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); var r = parseInt(h.substr(0, 2), 16), g = parseInt(h.substr(2, 2), 16), b = parseInt(h.substr(4, 2), 16); return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? '#111' : '#fff'; })(acc);
  if (location.protocol === 'file:' && home.slice(-1) === '/') home += 'index.html'; /* helyi fájlként a mappa helyett az oldal nyíljon meg */
  var DEMO = !A.production && /[?&]demo\b/.test(location.search); /* éles oldalon nincs bemutató admin */
  function ago(h) { return new Date(Date.now() - h * 3600e3).toISOString(); }
  var SAMPLE = (A.demoMessages || [
    { name: 'Minta Anna', contact: 'anna.minta@example.com', message: 'Jó napot! Szeretnék árajánlatot kérni. Mikor tudnánk egyeztetni?' },
    { name: 'Minta Péter', contact: '+36 30 000 0000', message: 'Kérem, hívjon vissza délután, a weboldalon látott szolgáltatással kapcsolatban érdeklődnék.' },
    { name: 'Minta Kata', contact: 'kata.minta@example.com', message: 'Köszönöm a gyors választ, a megbeszélt időpont nekem megfelel.' }
  ]).map(function (m, i) { return { id: i + 1, name: m.name, contact: m.contact, message: m.message, is_read: i > 1, created_at: ago([3, 27, 75][i] || 100 + i) }; });
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(q) { return document.querySelector(q); }
  function fmt(d) { return new Date(d).toLocaleString('hu-HU', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }); }

  document.title = A.name + ' – Admin';
  var css = document.createElement('style');
  css.textContent = [
    ':root{--a:' + acc + ';--bg:#f3f4f6;--card:#fff;--ink:#15181c;--mut:#6b7280;--line:#e5e7eb;--hov:#c9cdd3;--field:#f7f8fa;--fline:#d6d9de;--lab:#555;--head:#111418;--pri:#15181c;--priT:#fff;--bad:#b4432f;color-scheme:light}',
    /* sötét admin a sötét weboldalakhoz: SE_ADMIN.dark = true (opcionálisan bg: az oldal háttérszíne) */
    A.dark ? ':root{--bg:' + (A.bg || '#15191d') + ';--card:color-mix(in srgb,var(--bg) 86%,#fff);--ink:#e8ebee;--mut:#9aa3ad;--line:color-mix(in srgb,var(--bg) 72%,#fff);--hov:color-mix(in srgb,var(--bg) 55%,#fff);--field:color-mix(in srgb,var(--bg) 80%,#fff);--fline:color-mix(in srgb,var(--bg) 65%,#fff);--lab:#b8c0c8;--head:color-mix(in srgb,var(--bg) 70%,#000);--pri:var(--a);--priT:#fff;--bad:#ff8a7a;color-scheme:dark}header img{background:transparent!important;padding:0!important}' : '',
    '*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}',
    'button,.btn{font:700 14px system-ui,sans-serif;border-radius:10px;padding:10px 16px;cursor:pointer;border:1px solid var(--line);background:var(--card);color:var(--ink);text-decoration:none;display:inline-flex;align-items:center;gap:8px}',
    'button:hover,.btn:hover{border-color:var(--hov)}.pri{background:var(--pri);color:var(--priT);border-color:var(--pri)}.pri:hover{opacity:.9}',
    '.danger{color:var(--bad)}',
    'header{background:var(--head);color:#fff;padding:0 24px;height:64px;display:flex;align-items:center;gap:14px}',
    'header img{max-height:38px;max-width:140px;background:#fff;border-radius:6px;padding:3px}header b{font-size:16px}header span{color:#9ca3af;margin-right:auto}',
    'header button{background:transparent;color:#fff;border-color:rgba(255,255,255,.3)}',
    'main{max-width:1100px;margin:0 auto;padding:28px 20px 60px}',
    '.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;margin-bottom:28px}',
    '.card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:20px}',
    '.card h3{margin:0 0 6px;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:var(--mut)}',
    '.card .big{font-size:34px;font-weight:800;line-height:1.1}.card p{margin:6px 0 14px;color:var(--mut)}',
    '.card .row{display:flex;flex-wrap:wrap;gap:8px}',
    '.accent{border-top:4px solid var(--a)}',
    'h2{font-size:20px;margin:0}.bar{display:flex;align-items:center;gap:10px;margin:0 0 12px;flex-wrap:wrap}.bar h2{margin-right:auto}',
    '.seg button{border-radius:0;margin-left:-1px}.seg button:first-child{border-radius:10px 0 0 10px}.seg button:last-child{border-radius:0 10px 10px 0}.seg .on{background:var(--pri);color:var(--priT);border-color:var(--pri)}',
    '.msg{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px 18px;margin-bottom:10px;display:grid;gap:6px}',
    '.msg.unread{border-left:5px solid var(--a)}.msg .top{display:flex;gap:10px;align-items:baseline;flex-wrap:wrap}.msg .top b{font-size:16px}.msg .top small{color:var(--mut);margin-left:auto}',
    '.msg .txt{white-space:pre-wrap}.msg .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}.msg .row button,.msg .row a{padding:7px 12px;font-size:13px}',
    '.empty{text-align:center;color:var(--mut);padding:40px;background:var(--card);border:1px dashed var(--line);border-radius:14px}',
    '.login{min-height:100vh;display:grid;place-items:center;padding:20px}.login form{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:34px 30px;width:min(380px,100%)}',
    '.login img{max-height:64px;max-width:200px;display:block;margin:0 auto 12px}.login h1{font-size:22px;text-align:center;margin:0}.login p{text-align:center;color:var(--mut);margin:4px 0 16px}',
    'label{display:block;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--lab);margin:14px 0 6px}',
    'input{width:100%;background:var(--field);border:1px solid var(--fline);border-radius:10px;padding:11px 12px;font:inherit;color:var(--ink)}',
    '.login button{width:100%;justify-content:center;margin-top:18px}.err{color:var(--bad);min-height:1.3em;margin-top:10px;font-size:14px}',
    '.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#111418;color:#fff;padding:11px 20px;border-radius:999px;opacity:0;transition:opacity .3s;pointer-events:none}.toast.show{opacity:1}',
    '.help{font-size:14px;color:var(--mut)}.help li{margin:4px 0}',
    '.tag{justify-self:start;background:var(--a);color:' + accT + ';font-size:12px;font-weight:700;padding:3px 10px;border-radius:999px}'
  ].join('\n');
  document.head.appendChild(css);
  var toastEl = document.createElement('div'); toastEl.className = 'toast'; document.body.appendChild(toastEl);
  function toast(m) { toastEl.textContent = m; toastEl.classList.add('show'); clearTimeout(toastEl._t); toastEl._t = setTimeout(function () { toastEl.classList.remove('show'); }, 2800); }

  function loginView(errMsg) {
    document.body.innerHTML = '<div class="login"><form>' + (A.logo ? '<img src="' + esc(A.logo) + '" alt="">' : '') +
      '<h1>Admin belépés</h1><p>' + esc(A.name) + '</p>' +
      '<label for="em">E-mail</label><input type="email" id="em" autocomplete="username" required>' +
      '<label for="pw">Jelszó</label><input type="password" id="pw" autocomplete="current-password" required>' +
      '<div class="err" role="alert">' + esc(errMsg || '') + '</div><button class="pri">Belépés</button>' +
      '<p style="margin-top:18px"><a href="' + esc(home) + '" style="color:var(--mut)">← Vissza a weboldalra</a></p></form></div>';
    document.body.appendChild(toastEl);
    $('#em').focus();
    $('form').addEventListener('submit', function (e) {
      e.preventDefault(); var b = $('form button'); b.disabled = true;
      sb.auth.signInWithPassword({ email: $('#em').value.trim(), password: $('#pw').value }).then(function (r) {
        b.disabled = false;
        if (r.error) { $('.err').textContent = r.error.message === 'Invalid login credentials' ? 'Hibás e-mail cím vagy jelszó.' : r.error.message; return; }
        dash(r.data.user);
      });
    });
  }

  function dash(u) {
    user = u;
    document.body.innerHTML =
      (DEMO ? '<div style="background:' + acc + ';color:' + accT + ';text-align:center;font:600 14px system-ui,sans-serif;padding:9px 14px">Bemutató admin felület: a „Minta” üzenetek csak illusztrációk, a bemutató oldalon Ön által küldött üzenet pedig felül jelenik meg. Élesben ide érkeznek a weboldal valódi üzenetei.</div>' : '') + '<header>' + (A.logo ? '<img src="' + esc(A.logo) + '" alt="">' : '') + '<b>' + esc(A.name) + '</b><span>Admin felület</span>' +
      '<button id="out">Kijelentkezés</button></header><main>' +
      '<div class="grid">' +
      '<div class="card accent"><h3>Új üzenetek</h3><div class="big" id="cUnread">–</div><p>Kapcsolati űrlapról érkezett, még el nem olvasott üzenetek.</p></div>' +
      '<div class="card"><h3>Weboldal tartalma</h3><p id="cSaved">Betöltés…</p><div class="row"><a class="btn pri" href="' + esc(home) + (DEMO ? '?demo' : '?edit') + '">Oldal szerkesztése</a><a class="btn" href="' + esc(home) + '" target="_blank" rel="noopener">Megnyitás ↗</a></div></div>' +
      '<div class="card"><h3>Biztonsági mentés</h3><p>A teljes tartalom letöltése vagy visszaállítása fájlból.</p><div class="row"><button id="bExp">Letöltés</button><button id="bImp">Visszaállítás</button>' + (window.SE_DEFAULTS ? '<button id="bReset" class="danger">Alaphelyzet</button>' : '') + '</div></div>' +
      '</div>' +
      '<div class="bar"><h2>Üzenetek</h2><div class="seg"><button data-f="all" class="on">Összes</button><button data-f="unread">Olvasatlan</button><button data-f="read">Olvasott</button></div><button id="reload">Frissítés</button></div>' +
      '<div id="list"><div class="empty">Betöltés…</div></div>' +
      '<div class="card" style="margin-top:28px"><h3>Hogyan szerkesszem az oldalt?</h3><ul class="help">' +
      '<li>Nyomja meg az <b>Oldal szerkesztése</b> gombot, majd kattintson bármelyik szövegre, és írja át.</li>' +
      '<li>Képre kattintva új képet tölthet fel; a listaelemek fölött megjelenő kis sávval sorrendet változtathat, újat adhat hozzá vagy törölhet.</li>' +
      '<li>A <b>*csillagok közé*</b> írt szöveg a címekben kiemelt színnel jelenik meg.</li>' +
      '<li>A végén nyomja meg a <b>Mentés</b> gombot (vagy Ctrl+S), és a látogatók azonnal az új tartalmat látják.</li></ul></div>' +
      '</main>';
    document.body.appendChild(toastEl);
    $('#out').onclick = function () { if (DEMO) { location.href = home; return; } sb.auth.signOut().then(function () { loginView(); }); };
    if (DEMO) $('#out').textContent = 'Vissza a weboldalra';
    $('#reload').onclick = loadMsgs;
    document.querySelectorAll('.seg button').forEach(function (b) { b.onclick = function () { filter = b.dataset.f; document.querySelectorAll('.seg button').forEach(function (x) { x.classList.toggle('on', x === b); }); drawMsgs(); }; });
    $('#bExp').onclick = exportJson; $('#bImp').onclick = importJson; if ($('#bReset')) $('#bReset').onclick = resetDefault;
    loadMsgs(); loadContentInfo();
  }

  function loadContentInfo() {
    if (DEMO) { $('#cSaved').textContent = 'Élesben itt látja, mikor mentette utoljára az oldalt.'; return; }
    sb.from(C.table).select('updated_at').eq('id', A.id).maybeSingle().then(function (r) {
      $('#cSaved').textContent = r.error ? 'Hiba: ' + r.error.message : r.data ? 'Utoljára mentve: ' + fmt(r.data.updated_at) : 'Még nincs elmentve – az alapértelmezett tartalom látszik.';
    });
  }
  function loadMsgs() {
    if (DEMO) {
      var mine = []; try { mine = JSON.parse(localStorage.getItem('se-demo-msgs:' + A.id) || '[]'); } catch (e) { }
      msgs = mine.map(function (m, i) { return { id: 1000 + i, name: m.name, contact: m.contact, message: m.message, created_at: m.created_at, is_read: false, mine: true }; }).concat(SAMPLE);
      drawMsgs(); return;
    }
    sb.from(C.messages).select('*').eq('site_id', A.id).order('created_at', { ascending: false }).limit(500).then(function (r) {
      if (r.error) { $('#list').innerHTML = '<div class="empty">Nem sikerült betölteni: ' + esc(r.error.message) + '</div>'; return; }
      msgs = r.data; drawMsgs();
    });
  }
  function drawMsgs() {
    var unread = msgs.filter(function (m) { return !m.is_read; }).length; $('#cUnread').textContent = unread;
    var list = msgs.filter(function (m) { return filter === 'all' || (filter === 'unread' ? !m.is_read : m.is_read); });
    if (!list.length) { $('#list').innerHTML = '<div class="empty">' + (msgs.length ? 'Nincs ilyen üzenet.' : 'Még nem érkezett üzenet a weboldalról.') + '</div>'; return; }
    $('#list').innerHTML = list.map(function (m) {
      var c = m.contact, isMail = /@/.test(c), reply = isMail ? '<a class="btn" href="mailto:' + esc(c) + '?subject=' + encodeURIComponent('Válasz: ' + A.name) + '">Válasz e-mailben</a>' : (/\d{6,}/.test(c.replace(/\D/g, '')) ? '<a class="btn" href="tel:' + esc(c.replace(/[^\d+]/g, '')) + '">Hívás</a>' : '');
      return '<div class="msg' + (m.is_read ? '' : ' unread') + '" data-id="' + m.id + '">' + (m.mine ? '<span class="tag">Az Ön üzenete a bemutató oldalról</span>' : '') + '<div class="top"><b>' + esc(m.name) + '</b><span>' + esc(c) + '</span><small>' + fmt(m.created_at) + '</small></div>' +
        '<div class="txt">' + esc(m.message) + '</div><div class="row">' + reply +
        '<button data-act="toggle">' + (m.is_read ? 'Olvasatlannak jelöl' : 'Olvasottnak jelöl') + '</button><button data-act="del" class="danger">Törlés</button></div></div>';
    }).join('');
    $('#list').querySelectorAll('button[data-act]').forEach(function (b) {
      b.onclick = function () {
        var id = +b.closest('.msg').dataset.id, m = msgs.find(function (x) { return x.id === id; });
        if (DEMO) { if (b.dataset.act === 'toggle') m.is_read = !m.is_read; else if (confirm('Biztosan törli ezt az üzenetet? (Bemutató: csak itt tűnik el.)')) { msgs = msgs.filter(function (x) { return x.id !== id; }); if (m.mine) { try { localStorage.setItem('se-demo-msgs:' + A.id, JSON.stringify(msgs.filter(function (x) { return x.mine; }).map(function (x) { return { name: x.name, contact: x.contact, message: x.message, created_at: x.created_at }; }))); } catch (e) { } } } drawMsgs(); return; }
        if (b.dataset.act === 'toggle') sb.from(C.messages).update({ is_read: !m.is_read }).eq('id', id).then(function (r) { if (r.error) return toast(r.error.message); m.is_read = !m.is_read; drawMsgs(); });
        else if (confirm('Biztosan törli ezt az üzenetet? Nem visszavonható.')) sb.from(C.messages).delete().eq('id', id).then(function (r) { if (r.error) return toast(r.error.message); msgs = msgs.filter(function (x) { return x.id !== id; }); drawMsgs(); toast('Üzenet törölve'); });
      };
    });
  }
  function exportJson() {
    if (DEMO) { var a0 = document.createElement('a'); a0.href = URL.createObjectURL(new Blob([JSON.stringify(window.SE_DEFAULTS || {}, null, 2)], { type: 'application/json' })); a0.download = A.id + '-tartalom-minta.json'; a0.click(); return; }
    sb.from(C.table).select('data').eq('id', A.id).maybeSingle().then(function (r) {
      var d = r.data ? r.data.data : window.SE_DEFAULTS; if (!d) return toast('Nincs mit letölteni');
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' }));
      a.download = A.id + '-tartalom-' + new Date().toISOString().slice(0, 10) + '.json'; a.click();
    });
  }
  function saveData(d, msg) {
    sb.from(C.table).upsert({ id: A.id, data: d, updated_at: new Date().toISOString() }).then(function (r) { if (r.error) return toast('Hiba: ' + r.error.message); toast(msg); loadContentInfo(); });
  }
  function importJson() {
    if (DEMO) return toast('Bemutató módban a visszaállítás nem elérhető');
    var f = document.createElement('input'); f.type = 'file'; f.accept = 'application/json,.json';
    f.onchange = function () { var rd = new FileReader(); rd.onload = function () { try { var d = JSON.parse(rd.result); if (!d || typeof d !== 'object') throw 0; if (confirm('Felülírja a weboldal jelenlegi tartalmát a fájl tartalmával?')) saveData(d, 'Tartalom visszaállítva'); } catch (e) { toast('Ez nem egy érvényes mentésfájl'); } }; rd.readAsText(f.files[0]); };
    f.click();
  }
  function resetDefault() {
    if (DEMO) return toast('Bemutató módban ez nem elérhető'); if (confirm('Visszaállítja az oldalt az eredeti, alapértelmezett tartalomra? Előtte érdemes letölteni egy mentést.')) saveData(window.SE_DEFAULTS, 'Alapértelmezett tartalom visszaállítva'); }

  if (DEMO) { dash({ demo: true }); return; }
  var s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
  s.onload = function () { sb = supabase.createClient(C.supabaseUrl, C.supabaseAnonKey); sb.auth.getSession().then(function (r) { r.data.session ? dash(r.data.session.user) : loginView(); }); };
  s.onerror = function () { document.body.innerHTML = '<p style="padding:40px">Nem sikerült betölteni az admin felületet – van internetkapcsolat?</p>'; };
  document.head.appendChild(s);
})();
