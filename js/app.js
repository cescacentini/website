/* ─────────────────────────────────────────────────────────────
   cescacentini.com — behaviour
   plain javascript, no build step. content lives in js/data.js.
   routes: #/home, #/where, #/cases, #/cases/<no>, #/mystory, …
   ───────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  var SITE = window.SITE;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var mailto = function (subject, body) {
    window.location.href = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  };
  var val = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };

  /* ═════════════ router ═════════════ */
  var VIEWS = ['home', 'where', 'cases', 'projects', 'interests', 'tools', 'mystory', 'caffe', 'essays', 'coaching', 'library', 'meaning'];
  var TITLES = { home: 'cesca', where: 'where · cesca', cases: 'case files · cesca', projects: 'the modern renaissance · cesca', interests: 'people i admire · cesca', tools: 'tools i love · cesca', mystory: 'mystory · cesca', caffe: 'caffé · cesca', essays: 'essays · cesca', coaching: 'coaching · cesca', library: 'library · cesca', meaning: 'future of meaning · cesca' };

  function route() {
    var parts = (location.hash || '').replace(/^#\/?/, '').split('/');
    var view = VIEWS.indexOf(parts[0]) === -1 ? 'home' : parts[0];
    $$('.view').forEach(function (s) { s.hidden = s.getAttribute('data-view') !== view; });
    $$('[data-nav]').forEach(function (a) {
      if (a.getAttribute('data-nav') === view) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.title = TITLES[view];
    hideTip();
    Library.close();
    if (view === 'library') Library.show();
    if (view === 'cases') Cases.show(parts[1] ? decodeURIComponent(parts[1]) : null);
    window.scrollTo(0, 0);
  }

  /* in-page anchors like the cv timeline: scroll without changing the route */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-scroll]');
    if (!a) return;
    var target = document.getElementById(a.getAttribute('data-scroll'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });

  /* ═════════════ home: book tooltip ═════════════ */
  var tip = $('#book-tip');
  function hideTip() { if (tip) tip.hidden = true; }
  function showTip(el, x, y) {
    $('#book-tip-label').textContent = el.getAttribute('data-tip');
    tip.hidden = false;
    tip.style.left = Math.max(8, Math.min(x + 16, window.innerWidth - tip.offsetWidth - 8)) + 'px';
    tip.style.top = Math.min(y + 18, window.innerHeight - tip.offsetHeight - 8) + 'px';
  }
  var tipTarget = function (e) { return e.target.closest && e.target.closest('[data-tip]'); };
  document.addEventListener('mousemove', function (e) {
    var el = tipTarget(e);
    if (el) showTip(el, e.clientX, e.clientY); else hideTip();
  });
  document.addEventListener('click', function (e) { // touch screens
    var el = tipTarget(e);
    if (el) showTip(el, e.clientX, e.clientY); else hideTip();
  });
  document.addEventListener('focusin', function (e) { // keyboard
    var el = tipTarget(e);
    if (!el) { hideTip(); return; }
    var r = el.getBoundingClientRect(); showTip(el, r.left, r.bottom - 10);
  });

  /* ═════════════ books: currently reading + library ═════════════ */
  var BOOK_INKS = [['#007a3d', '#fff'], ['#e9dab6', '#1b1b18'], ['#22324a', '#f0e6c8'], ['#cfdcc6', '#1b1b18'], ['#e6cfc6', '#1b1b18'], ['#6b2f2a', '#f6e9d8'], ['#cdd7e2', '#1b1b18'], ['#ecd28f', '#1b1b18']];
  function coverHtml(b, eager) {
    if (b.cover) return '<img src="' + esc((window.COVERS || {})[b.cover] || 'assets/img/books/' + b.cover) + '" alt=""' + (eager ? '' : ' loading="lazy"') + '>';
    var c = BOOK_INKS[(b.title.length * 7 + b.author.length * 3) % BOOK_INKS.length];
    var long = b.title.length > 34 || /\S{12,}/.test(b.title);
    return '<span class="cover-made' + (long ? ' is-long' : '') + '" style="background:' + c[0] + ';color:' + c[1] + '"><b>' + esc(b.title) + '</b><i>' + esc(b.author) + '</i></span>';
  }

  var Library = (function () {
    var BOOKS = [], STATES = ['read', 'started', 'to read', 'all'];
    var state = 'read', shelf = '', query = '', before = 'read';
    var plain = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };

    SITE.reading.forEach(function (b) { BOOKS.push(Object.assign({}, b, { status: 'reading now', shelf: 'on the nightstand', id: BOOKS.length })); });
    var NIGHT = BOOKS.length;
    SITE.library.forEach(function (s) {
      s.books.forEach(function (b) { BOOKS.push(Object.assign({}, b, { status: b.status || 'read', shelf: s.shelf, id: BOOKS.length })); });
    });
    var SHELVED = BOOKS.slice(NIGHT);

    function button(b, eager) {
      return '<button type="button" class="book' + (b.status === 'started' ? ' is-started' : '') + '" data-book="' + b.id + '" data-tip="' + esc(b.title + ' · ' + b.author) + '" aria-label="' + esc(b.title + ', ' + b.author + (b.status === 'read' ? '' : ', ' + b.status)) + '">' + coverHtml(b, eager) + '</button>';
    }
    var inState = function (b) { return state === 'all' || b.status === state; };

    function render() {
      $('#lib-states').innerHTML = STATES.map(function (s) {
        var n = s === 'all' ? SHELVED.length : SHELVED.filter(function (b) { return b.status === s; }).length;
        return '<button type="button" data-state="' + s + '" aria-pressed="' + (s === state) + '">' + (s === 'all' ? 'everything' : s) + ' <span>' + n + '</span></button>';
      }).join('');
      $('#lib-shelf').value = shelf;

      var q = plain(query.trim());
      var found = SHELVED.filter(function (b) {
        return inState(b) && (!shelf || b.shelf === shelf) && (!q || plain(b.title + ' ' + b.author).indexOf(q) !== -1);
      });
      var one = !!(q || shelf);   /* one open shelf, or a row per theme */
      var html = '';
      if (!found.length) {
        html = '<p class="lib-empty">' + (q ? 'nothing by that name on the shelf. maybe you should recommend it to me, just below.' : 'nothing here yet.') + '</p>';
      } else if (one) {
        html = '<section class="shelf"><div class="shelf-top"><h3>' + (q ? 'found' : esc(shelf)) + ' <span>' + found.length + '</span></h3>' +
          (q ? '' : '<button type="button" class="shelf-all" data-shelf="">← all shelves</button>') + '</div><ul class="wall">' +
          found.map(function (b) { return '<li>' + button(b) + '</li>'; }).join('') + '</ul></section>';
      } else {
        html = SITE.library.map(function (s) {
          var bs = found.filter(function (b) { return b.shelf === s.shelf; });
          if (!bs.length) return '';
          return '<section class="shelf"><div class="shelf-top"><h3>' + esc(s.shelf) + ' <span>' + bs.length + '</span></h3>' +
            '<button type="button" class="shelf-all" data-shelf="' + esc(s.shelf) + '" aria-label="see all of ' + esc(s.shelf) + '">see all →</button></div>' +
            '<ul class="plank">' + bs.map(function (b) { return '<li>' + button(b) + '</li>'; }).join('') + '</ul></section>';
        }).join('');
      }
      $('#lib-shelves').innerHTML = html;
      $$('#lib-shelves .shelf').forEach(function (s) {   /* no "see all" when the whole row already fits */
        var ul = $('.plank', s), all = $('.shelf-all', s);
        if (ul && ul.clientWidth && ul.scrollWidth <= ul.clientWidth + 2) all.hidden = true;
      });
    }

    function open(id) {
      var b = BOOKS[id], d = $('#book-card');
      if (!b) return;
      var same = BOOKS.filter(function (x) { return x.author === b.author && x.id !== b.id; }).slice(0, 6);
      var ask = b.status === 'to read' ? 'convince me to read it next →' : b.status === 'read' ? 'tell me what you thought of it →' : 'read it too? tell me →';
      $('#book-card-body').innerHTML =
        '<div class="card-cover">' + coverHtml(b, true) + '</div><div class="card-text">' +
        '<p class="card-state">' + esc(b.status) + (b.status === 'reading now' ? '' : ' · ' + esc(b.shelf)) + '</p>' +
        '<h3 id="book-card-title">' + esc(b.title) + '</h3><p class="card-author">' + esc(b.author) + '</p>' +
        (same.length ? '<p class="card-more-label">also by them, on my shelf</p><div class="card-more">' + same.map(function (x) { return button(x, true); }).join('') + '</div>' : '') +
        '<button type="button" class="card-mail" data-book-mail="' + b.id + '">' + ask + '</button></div>';
      hideTip();
      if (!d.open) d.showModal();
      d.scrollTop = 0;
    }

    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-book]');
      if (t) { open(+t.getAttribute('data-book')); return; }
      if ((t = e.target.closest('[data-book-mail]'))) { var b = BOOKS[+t.getAttribute('data-book-mail')]; mailto('about "' + b.title + '"', 'ciao cesca,\n\nabout ' + b.title + ' by ' + b.author + ':\n\n'); return; }
      if ((t = e.target.closest('#lib-states [data-state]'))) {
        state = before = t.getAttribute('data-state'); render();
        var on = $('#lib-states [aria-pressed="true"]'); if (on) on.focus({ preventScroll: true });
        return;
      }
      if ((t = e.target.closest('.shelf-all'))) { shelf = t.getAttribute('data-shelf'); render(); $('#lib-tools').scrollIntoView({ block: 'start' }); $('#lib-shelf').focus({ preventScroll: true }); return; }
      if (e.target.id === 'book-card' || e.target.closest('[data-card-close]')) $('#book-card').close();
    });

    function init() {
      $$('[data-reading]').forEach(function (d) { d.innerHTML = BOOKS.slice(0, NIGHT).map(function (b) { return button(b, true); }).join(''); });
      $('#lib-shelf').innerHTML = '<option value="">all shelves</option>' + SITE.library.map(function (s) { return '<option>' + esc(s.shelf) + '</option>'; }).join('');
      $('#lib-shelf').addEventListener('change', function () { shelf = this.value; render(); });
      $('#lib-search').addEventListener('input', function () {
        if (!query.trim() && this.value.trim()) { before = state; state = 'all'; }   /* a search looks through everything */
        if (query.trim() && !this.value.trim()) state = before;
        query = this.value; render();
      });
    }
    /* the library's covers travel in one file, fetched the first time the library is opened */
    var ready = false, asked = false;
    function show() {
      if (ready) { render(); return; }
      if (asked) return;
      asked = true;
      $('#lib-shelves').innerHTML = '<p class="lib-empty">getting the books down from the shelves…</p>';
      var s = document.createElement('script');
      s.src = 'js/covers.js?v=1';
      s.onload = s.onerror = function () { ready = true; render(); };
      document.head.appendChild(s);
    }
    return { init: init, show: show, close: function () { var d = $('#book-card'); if (d.open) d.close(); } };
  })();

  /* ═════════════ where ═════════════ */
  var Where = (function () {
    var T = SITE.travel, HOME = T.home, DAY = 86400000;
    var MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
    var parse = function (s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); };
    var fmt = function (d) { return MONTHS[d.getMonth()] + ' ' + d.getDate(); };
    var addDays = function (d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); };
    var days = function (a, b) { return Math.round((b - a) / DAY) + 1; };
    var city = function (place) { return place.split(',')[0]; };
    var segs = [], today;

    function build() {
      var t0 = new Date(); today = new Date(t0.getFullYear(), t0.getMonth(), t0.getDate());
      var trips = T.trips.filter(function (t) { return !t.hidden; })
        .map(function (t) { return Object.assign({}, t, { from: parse(t.start), to: parse(t.end) }); })
        .filter(function (t) { return t.to >= today; })
        .sort(function (a, b) { return a.from - b.from; });
      var last = trips.length ? trips[trips.length - 1].to : today;
      var horizon = new Date(Math.max(addDays(today, 83).getTime(), addDays(last, 21).getTime()));
      var cursor = today;
      segs = [];
      trips.forEach(function (t) {
        if (t.from > cursor) segs.push({ place: HOME.place, match: HOME.match, isHome: true, from: cursor, to: addDays(t.from, -1) });
        segs.push({ place: t.place, note: t.note, when: t.when, match: t.match || [], isHome: false, from: t.from < cursor ? cursor : t.from, to: t.to });
        cursor = addDays(t.to, 1);
      });
      if (cursor <= horizon) segs.push({ place: HOME.place, match: HOME.match, isHome: true, from: cursor, to: horizon, open: true });
      var byMonth = T.homeByMonth || {};
      var fromDate = (T.homeFromDate || []).map(function (h) { return { from: parse(h.from), place: h.place, note: h.note }; }).sort(function (a, b) { return a.from - b.from; });
      segs.forEach(function (s) {
        if (!s.isHome) return;
        var note = byMonth[s.from.getMonth() + 1] || HOME.note, place = HOME.place;
        fromDate.forEach(function (h) { if (h.from <= s.from) { note = h.note; place = h.place || HOME.place; } });
        if (place !== HOME.place) { s.place = place; s.match = []; }
        s.note = note;
      });
      return horizon;
    }
    var range = function (s) { return s.when || (fmt(s.from) + ' – ' + fmt(s.to)); };

    function render() {
      var horizon = build();
      var cur = segs[0], nxt = segs[1];
      $('#where-now-place').textContent = cur.place;
      $('#where-now-until').textContent = cur.open ? 'no trips planned yet' : 'until ' + (cur.when && cur.when.indexOf('– ') !== -1 ? cur.when.split('– ').pop() : fmt(cur.to));
      $('#where-now-next').textContent = nxt ? 'then: ' + nxt.place + ' →' : '';
      $('#where-home-city').textContent = city(HOME.place);
      $('#footer-city').textContent = cur.place;

      /* ribbon */
      var total = days(today, horizon);
      var pct = function (d) { return (Math.round((d - today) / DAY) / total) * 100; };
      var html = '<span class="ribbon-line"></span>';
      segs.filter(function (s) { return !s.isHome; }).forEach(function (s, i) {
        var left = pct(s.from), width = Math.max(1.5, pct(addDays(s.to, 1)) - left);
        var pos = left > 70 ? 'right:' + Math.max(0, 100 - left - width) + '%' : 'left:' + left + '%';
        html += '<span class="ribbon-bar" title="' + esc(s.place + ' · ' + range(s)) + '" style="left:' + left + '%;width:' + width + '%"></span>';
        html += '<span class="ribbon-label" style="top:' + (i % 2 ? 20 : 2) + 'px;' + pos + '">' + esc(city(s.place)) + '</span>';
      });
      html += '<span class="ribbon-today"></span><span class="ribbon-tick is-today" style="left:0">today</span>';
      for (var m = new Date(today.getFullYear(), today.getMonth() + 1, 1); m <= horizon; m = new Date(m.getFullYear(), m.getMonth() + 1, 1)) {
        var p = pct(m);
        if (p > 8 && p < 95) html += '<span class="ribbon-tick" style="left:' + p + '%">' + MONTHS[m.getMonth()] + '</span>';
      }
      $('#where-ribbon').innerHTML = html;

      /* coming up */
      $('#where-stops').innerHTML = segs.map(function (s, i) {
        var dates = i === 0 ? (s.open ? 'now' : 'now – ' + fmt(s.to)) : (s.open ? 'from ' + fmt(s.from) : range(s));
        return '<li><span class="stop-dates' + (i === 0 ? ' is-now' : '') + '">' + esc(dates) + '</span>' +
          '<span class="stop-body"><span class="stop-place">' + esc(s.place) + '</span><span class="stop-note">' + esc(s.note || '') + '</span></span></li>';
      }).join('');
    }

    function match() {
      var q = val('where-city').toLowerCase(), hit = null, cur = segs[0], text = '';
      if (q.length >= 2) {
        segs.some(function (s) {
          var keys = [city(s.place)].concat(s.match || []);
          if (keys.some(function (k) { return k === q || (q.length >= 3 && (k.indexOf(q) !== -1 || q.indexOf(k) !== -1)); })) { hit = s; return true; }
          return false;
        });
      }
      if (hit && hit.isHome) text = 'that’s my home base. i’m there ' + (hit === cur ? 'right now' : 'from ' + fmt(hit.from)) + ', the moka is on the stove.';
      else if (hit) text = 'yes! i’ll be in ' + hit.place + ', ' + (hit === cur ? 'until ' + fmt(hit.to) : range(hit)) + '. write to me and let’s meet.';
      else if (q.length >= 3) text = 'not on the map yet. leave it with me and i’ll write when i’m around.';
      var box = $('#where-match');
      box.textContent = text;
      box.hidden = !text;
    }

    function send() {
      var c = val('where-city'), n = val('where-name');
      var body = 'hi cesca,\n\nlet me know when you’re in ' + (c || '[my city]') + '.\n';
      if (n) body += '\n— ' + n;
      mailto('tell me when you’re in ' + (c || 'my city'), body);
    }

    return { render: render, match: match, send: send };
  })();

  /* ═════════════ tools ═════════════ */
  function renderTools() {
    $('#tools-grid').innerHTML = SITE.tools.map(function (t) {
      return '<li><div class="tool-tile"><div class="tool-icon' + (t.pad ? ' pad' : '') + '"><img src="' + esc(t.img) + '" alt="' + esc(t.name) + ' logo" loading="lazy"></div>' +
        '<span class="tool-name">' + esc(t.name) + '</span></div></li>';
    }).join('');
  }

  /* ═════════════ case files ═════════════ */
  var Cases = (function () {
    var DRAWERS = [['am', 'A – M'], ['nz', 'N – Z'], ['p', 'PROPOSALS']];
    var LABEL = { am: 'a – m', nz: 'n – z', p: 'proposals' };
    var TABS = [['brief', 'the brief'], ['looking', 'looking for'], ['resources', 'resources']];
    var openDrawer = 'am', tab = 'brief', current = null, built = false;

    var all = function () {
      return SITE.cases.map(function (c) { return Object.assign({ kind: 'case' }, c); })
        .concat((SITE.proposals || []).map(function (p) { return Object.assign({ kind: 'proposal', color: '#efe6d2' }, p, { status: 'proposed' }); }))
        .map(function (c) {
          var first = (c.title || '').trim().charAt(0).toLowerCase();
          c.color = c.color || '#e9dab6';
          c.drawer = c.kind === 'proposal' ? 'p' : (first >= 'a' && first <= 'm' ? 'am' : 'nz');
          return c;
        });
    };
    var stampClass = function (s) { return 'stamp s-' + String(s).replace(/\s+/g, '-'); };

    function buildCabinet() {
      var files = all();
      $('#cabinet').innerHTML = DRAWERS.map(function (d) {
        var items = files.filter(function (c) { return c.drawer === d[0]; });
        var folders = items.map(function (c, j) {
          return '<button type="button" class="folder" data-open="' + esc(c.no) + '" style="--c:' + esc(c.color) + ';--i:' + j + ';--tab-x:' + (10 + (j % 3) * 40) + 'px" aria-label="' + esc((c.kind === 'proposal' ? 'proposed file ' : 'case file ') + c.no + ', ' + c.title + ', ' + c.status) + '">' +
            '<span class="folder-tab">No. ' + esc(c.no) + '</span>' +
            '<span class="folder-label">' + esc(c.title) + '</span>' +
            '<span class="' + stampClass(c.status) + '">' + esc(c.status) + '</span></button>';
        }).join('');
        if (d[0] === 'p') {
          folders += '<button type="button" class="folder is-new" data-action="propose-start" style="--c:#fbfaf6;--i:' + items.length + ';--tab-x:' + (10 + (items.length % 3) * 40) + 'px">' +
            '<span class="folder-tab">new</span><span class="folder-new-title">+ propose<br>a file</span>' +
            '<span class="folder-new-sub">a project, a question, a collaboration. write your own case.</span></button>';
        }
        return '<div class="drawer" data-drawer="' + d[0] + '">' +
          '<div class="drawer-interior"><div class="drawer-row">' + folders + '</div></div>' +
          '<button type="button" class="drawer-face" data-toggle="' + d[0] + '" aria-expanded="false">' +
            '<span class="drawer-label">' + d[1] + '</span><span class="drawer-handle"></span></button></div>';
      }).join('');
      built = true;
      setDrawer(openDrawer);
    }

    function setDrawer(key) {
      openDrawer = key;
      $$('#cabinet .drawer').forEach(function (d) {
        var on = d.getAttribute('data-drawer') === key;
        d.classList.toggle('is-open', on);
        d.querySelector('.drawer-interior').setAttribute('aria-hidden', on ? 'false' : 'true');
        d.querySelector('.drawer-face').setAttribute('aria-expanded', on ? 'true' : 'false');
      });
    }

    function show(no) {
      if (!built) buildCabinet();
      current = no ? all().filter(function (c) { return c.no === no; })[0] || null : null;
      $('#cases-index').hidden = !!current;
      $('#case-open').hidden = !current;
      if (current) { tab = 'brief'; renderFile(); }
    }

    function renderFile() {
      var c = current;
      var ideas = c.color.toLowerCase() === '#e6cfc6' ? '#d3e2cb' : '#efc9c4';
      var meta = 'filed ' + c.opened + '. status: ' + c.status + '.' + (c.by ? ' proposed by ' + c.by + '.' : '');
      var margin = 'opened ' + c.opened + '.\nstatus: ' + c.status + '.\n' + (c.by ? 'proposed by ' + c.by + '.' : 'filed by cesca.') + '\nif this is yours too, take the case.';
      $('#case-open').innerHTML =
        '<article class="file">' +
          '<div class="file-top">' +
            '<nav class="crumbs" aria-label="breadcrumb"><a href="#/cases">← case files</a><span>/</span><span>' + LABEL[c.drawer] + '</span><span>/</span><span>No. ' + esc(c.no) + '</span></nav>' +
            '<p class="file-meta">' + esc(meta) + '</p>' +
          '</div>' +
          '<h2 class="file-title">' + esc(c.title) + '</h2>' +
          '<div class="file-folder" style="--c:' + esc(c.color) + '">' +
            '<div class="file-tabs" role="tablist" aria-label="sections">' +
              TABS.map(function (t) { return '<button type="button" role="tab" class="file-tab" data-tab="' + t[0] + '" aria-selected="false">' + t[1] + '</button>'; }).join('') +
            '</div>' +
            '<div class="paper">' +
              '<span class="punch punch-1"></span><span class="punch punch-2"></span><span class="punch punch-3"></span>' +
              '<span class="file-no">File №' + esc(c.no) + '</span>' +
              '<div class="paper-cols"><p class="margin-note">' + esc(margin) + '</p><div class="paper-main" id="paper-main"></div></div>' +
              '<svg class="round-stamp" width="86" height="86" viewBox="0 0 100 100" aria-hidden="true"><defs><path id="cf-ring" d="M50 50 m-36 0 a36 36 0 1 1 72 0 a36 36 0 1 1 -72 0"/></defs>' +
                '<circle cx="50" cy="50" r="46" fill="none" stroke="#007a3d" stroke-width="2"/><circle cx="50" cy="50" r="27" fill="none" stroke="#007a3d" stroke-width="1"/>' +
                '<text font-family="Courier Prime, monospace" font-size="9.5" letter-spacing="2.4" fill="#007a3d"><textPath href="#cf-ring">CESCA · CASE FILES · ' + esc(c.opened) + ' ·</textPath></text>' +
                '<text x="50" y="55" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="15" fill="#007a3d">filed</text></svg>' +
              '<div class="paper-foot"><span>cescacentini.com</span><span id="paper-page"></span></div>' +
            '</div>' +
            '<div class="file-extras">' +
              '<div class="ideas-card" style="--ideas:' + ideas + '"><p class="h">loose ideas</p><ul>' +
                (c.ideas || []).map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') +
              '</ul><p class="foot"><span>No. ' + esc(c.no) + '</span><span>notes</span></p></div>' +
              '<button type="button" class="slip" data-action="take-case" style="clip-path:' + zigzag() + '">' +
                '<svg class="clip" width="20" height="52" viewBox="0 0 22 58" fill="none" stroke="#6f6e69" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 20V8a5 5 0 0 1 10 0v38a7 7 0 0 1-14 0V14"/></svg>' +
                '<span class="t">TAKE THE CASE</span><span class="r"><span>RE: No. ' + esc(c.no) + '</span><span>TO: CESCA</span></span>' +
                '<span class="rule"></span><span class="s">opens your mail, addressed to me →</span></button>' +
            '</div>' +
          '</div>' +
        '</article>';
      setTab(tab);
    }

    function setTab(t) {
      tab = t;
      var c = current;
      $$('#case-open .file-tab').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-tab') === t ? 'true' : 'false'); });
      var title = { brief: 'the brief', looking: 'looking for', resources: 'resources' }[t], body;
      if (t === 'brief') body = '<p>' + esc(c.summary) + '</p>';
      else if (t === 'looking') body = '<ul>' + (c.lookingFor || []).map(function (x) { return '<li>— ' + esc(x) + '</li>'; }).join('') + '</ul>';
      else body = '<ul>' + (c.resources || []).map(function (r) { return '<li>— <a class="ul" href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.label) + '</a></li>'; }).join('') + '</ul>';
      $('#paper-main').innerHTML = '<h4>' + title + '</h4>' + body;
      $('#paper-page').textContent = '0' + (['brief', 'looking', 'resources'].indexOf(t) + 1);
    }

    function zigzag() {
      var top = [], bot = [];
      for (var x = 0; x <= 100; x += 4) { top.push(x + '% ' + (x % 8 ? 4 : 0) + 'px'); bot.unshift(x + '% calc(100% - ' + (x % 8 ? 0 : 4) + 'px)'); }
      return 'polygon(' + top.concat(bot).join(',') + ')';
    }

    function take() {
      var c = current;
      mailto('re: case file no. ' + c.no + ' · ' + c.title, 'hi cesca,\n\ni’d like to take this case. here’s what i’d bring:\n\n');
    }

    function propose(open) {
      var box = $('#propose');
      box.hidden = !open;
      if (open) box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    function sendProposal() {
      var title = val('prop-title'), about = val('prop-about'), bring = val('prop-bring'), link = val('prop-link'), name = val('prop-name');
      var body = 'hi cesca,\n\nhere’s a case file i’d like to propose.\n\ncase title: ' + (title || '[title]') + '\n\n';
      if (about) body += 'what it’s about:\n' + about + '\n\n';
      if (bring) body += 'what i’d bring:\n' + bring + '\n\n';
      if (link) body += 'link: ' + link + '\n\n';
      if (name) body += '— ' + name;
      mailto('case file proposal' + (title ? ': ' + title : ''), body);
    }

    document.addEventListener('click', function (e) {
      var t;
      if ((t = e.target.closest('[data-toggle]'))) { var k = t.getAttribute('data-toggle'); setDrawer(openDrawer === k ? 'none' : k); }
      else if ((t = e.target.closest('[data-open]'))) { location.hash = '#/cases/' + encodeURIComponent(t.getAttribute('data-open')); }
      else if ((t = e.target.closest('[data-tab]'))) { setTab(t.getAttribute('data-tab')); }
    });

    return { show: show, take: take, propose: propose, sendProposal: sendProposal };
  })();

  /* ═════════════ actions ═════════════ */
  var ACTIONS = {
    'where-send': Where.send,
    'take-case': Cases.take,
    'propose-start': function () { Cases.propose(true); },
    'propose-cancel': function () { Cases.propose(false); },
    'propose-send': Cases.sendProposal,
    'recommend': function () {
      var title = val('lib-title'), author = val('lib-author'), why = val('lib-why'), from = val('lib-from');
      var body = '';
      if (title) body += 'book: ' + title + '\n';
      if (author) body += 'author: ' + author + '\n';
      if (why) body += '\nwhy: ' + why + '\n';
      if (from) body += '\n— ' + from;
      mailto('a book for your library' + (title ? ': ' + title : ''), body);
    }
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-action]');
    if (b && ACTIONS[b.getAttribute('data-action')]) ACTIONS[b.getAttribute('data-action')]();
  });

  /* ═════════════ start ═════════════ */
  Where.render();
  $('#where-city').addEventListener('input', Where.match);
  Library.init();
  renderTools();
  window.addEventListener('hashchange', route);
  route();
})();
