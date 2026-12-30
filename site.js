/* Struggle Projects — behaviour. Content comes from content.js, image sizes from images/manifest.js. */
(function () {
  'use strict';
  var C = window.CONTENT || {}, MF = window.MANIFEST || {};
  var SET = Object.assign({ marqueeSpeed: 40, projectsView: 'image', projectsOrder: 'selected', cursorLabels: true, phoneLandscapes: 'fill' }, C.settings || {});
  var app = document.getElementById('app'), countEl = document.getElementById('count'), cur = document.getElementById('cur');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var pad = function (n) { return ('00' + n).slice(-3); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var has = function (id) { if (MF[id]) return true; console.warn('content.js uses "' + id + '" but it has no exported images. Run Add Photos.'); return false; };

  /* ── Data ── */
  function src(id, w) { var m = MF[id]; return 'images/' + id + '-' + w + '.jpg' + (m.v > 1 ? '?v=' + m.v : ''); }
  function srcset(id) { return MF[id].widths.map(function (w) { return src(id, w) + ' ' + w + 'w'; }).join(', '); }
  function thumb(id) { return src(id, MF[id].widths[0]); }
  function ratio(id) { return MF[id].w / MF[id].h; }
  function alt(id) { return (C.alt && C.alt[id]) || ''; }
  // An item is one screen of a viewer: { ids: [one or two photo ids], full: true|false }
  function toItem(x) {
    var it = typeof x === 'string' ? { ids: [x] } : Array.isArray(x) ? { ids: x.slice(0, 2) } : x && x.full ? { ids: [x.full], full: true } : null;
    if (!it) return null;
    it.ids = it.ids.filter(has);
    return it.ids.length ? it : null;
  }
  // Phones: a pair becomes two screens, and a landscape fills the window, so nothing sits small in white space.
  var phone = matchMedia('(max-width: 639px)');
  function forScreen(items) {
    if (!phone.matches) return items;
    return [].concat.apply([], items.map(function (it) {
      return it.ids.map(function (id) { return { ids: [id], full: it.full || (SET.phoneLandscapes !== 'fit' && ratio(id) > 1) }; });
    }));
  }
  function indexOfPhoto(items, id) { for (var k = 0; k < items.length; k++) if (items[k].ids.indexOf(id) >= 0) return k; return 0; }
  var HOME = (C.home || []).map(toItem).filter(Boolean);
  var PROJECTS = (C.projects || []).map(function (p, i) {
    var q = Object.assign({ client: '', title: '', year: '', types: [], services: [], details: '' }, p);
    q.items = (p.photos || []).map(toItem).filter(Boolean);
    q.ids = [].concat.apply([], q.items.map(function (it) { return it.ids; }));
    q.selected = i;
    q.name = [q.client, q.title].filter(Boolean).join(', ');
    return q;
  }).filter(function (p) { return p.items.length; });
  var byId = {}; PROJECTS.forEach(function (p) { byId[p.id] = p; });

  /* ── Images ── */
  function sizesFor(it, id) {
    var r = ratio(id).toFixed(4);
    if (it.full) return 'max(100vw, calc(100vh * ' + r + '))';
    return '(max-width: 639px) min(100vw, calc((100vh - 129px) * ' + r + ')), min(' + (it.ids.length > 1 ? 'calc(50vw - 6px)' : '100vw') + ', calc(60vh * ' + r + '))';
  }
  function imgTag(it, id, eager) {
    var m = MF[id];
    return '<img src="' + src(id, m.widths[Math.min(2, m.widths.length - 1)]) + '" srcset="' + srcset(id) + '" sizes="' + sizesFor(it, id) + '" width="' + m.w + '" height="' + m.h +
      '" alt="' + esc(alt(id)) + '" draggable="false" decoding="async"' + (eager ? ' fetchpriority="high"' : '') + ' style="--r:' + ratio(id).toFixed(4) + ';background-color:' + (m.color || '#ddd') + ';background-image:url(' + thumb(id) + ')' + (it.full && C.focus && C.focus[id] != null ? ';object-position:' + (+C.focus[id]) + '% 50%' : '') + '">';
  }
  function warm(it) { if (!it) return; it.ids.forEach(function (id) { var im = new Image(); im.sizes = sizesFor(it, id); im.srcset = srcset(id); }); }

  /* ── Viewer: one screen at a time, click right for next, left for previous ── */
  var viewer = null;
  function mountViewer(items, start, opts) {
    var n = items.length, i = Math.max(0, Math.min(n - 1, start || 0)), proj = opts.project;
    app.innerHTML = '<section class="viewer' + (proj ? ' project' : '') + '"><div class="stage" id="stage"></div>' +
      '<button class="half prev" type="button" aria-label="Previous"></button><button class="half next" type="button" aria-label="Next"></button>' +
      (proj ? '<div class="pinfo">' +
          '<span class="c1">' + esc(proj.client || proj.title) + '</span><span class="c2">' + esc(proj.client ? proj.title : proj.year) + '</span>' +
          '<span class="c4">' + esc(proj.types.join(', ')) + '</span><span class="c5">' + esc(proj.services.join(', ')) + '</span>' +
          '<span class="pm pcount"></span><button class="c6" type="button" id="detailsBtn">Project details</button>' +
          '<button class="pm pprev" type="button">Prev</button><button class="pm pnext" type="button">Next</button></div>' +
          '<div class="details" id="details" role="dialog" aria-label="Project details"><button class="x" type="button" id="detailsClose">Close</button><dl>' +
          [['Client', proj.client], ['Project', proj.title], ['Year', proj.year], ['Type', proj.types.join(', ')], ['Services', proj.services.join(', ')], ['Images', String(proj.ids.length)]]
            .filter(function (r) { return r[1]; }).map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('') +
          '</dl>' + (proj.details ? '<p>' + esc(proj.details) + '</p>' : '') + '</div>'
        : '<div class="mnav"><button type="button" class="pprev">Prev</button><span class="pcount"></span><button type="button" class="pnext">Next</button></div>' +
          // The strip is laid out three times over so it can loop: there is always something either side of the centre.
          '<div class="strip" id="strip" aria-label="All frames">' + [0, 1, 2].map(function (copy) { return items.map(function (it, k) {
            return '<button type="button" data-k="' + k + '"' + (copy === 1 ? ' aria-label="Frame ' + (k + 1) + '"' : ' tabindex="-1" aria-hidden="true"') + '><img src="' + thumb(it.ids[0]) + '" alt="" loading="' + (copy === 1 && Math.abs(k - i) < 12 ? 'eager' : 'lazy') + '" draggable="false"></button>';
          }).join(''); }).join('') + '</div>') + '</section>';
    var root = app.firstChild, stage = root.querySelector('#stage'), strip = root.querySelector('#strip');
    var tw = function () { return strip.firstChild.getBoundingClientRect().width; };
    var auto = 0;                                   // ignore scroll events caused by our own scrolling
    function show(k, fromScroll) {
      i = (k % n + n) % n;
      var it = items[i];
      stage.innerHTML = '<div class="item' + (it.full ? ' full' : it.ids.length > 1 ? ' pair' : '') + '">' + it.ids.map(function (id) { return imgTag(it, id, true); }).join('') + '</div>';
      root.classList.toggle('over', !!it.full);
      var label = pad(i + 1) + ' of ' + pad(n);
      countEl.textContent = label;
      [].forEach.call(root.querySelectorAll('.pcount'), function (e) { e.textContent = label; });
      if (strip) {
        [].forEach.call(strip.children, function (b, k2) { b.classList.toggle('on', k2 % n === i); });
        if (!fromScroll) {
          var w = tw(), at = strip.scrollLeft / w, best = n + i;
          if (!opts.first) [i, n + i, 2 * n + i].forEach(function (c) { if (Math.abs(c - at) < Math.abs(best - at)) best = c; });
          auto = Date.now() + 700; strip.scrollTo({ left: best * w, behavior: reduce.matches || opts.first ? 'auto' : 'smooth' });
        }
      }
      opts.first = false;
      opts.onChange && opts.onChange(i);
      warm(items[(i + 1) % n]); warm(items[(i - 1 + n) % n]);
    }
    function step(d) { show(i + d); }
    root.querySelector('.half.next').addEventListener('click', function () { step(1); });
    root.querySelector('.half.prev').addEventListener('click', function () { step(-1); });
    [].forEach.call(root.querySelectorAll('.pnext'), function (b) { b.addEventListener('click', function () { step(1); }); });
    [].forEach.call(root.querySelectorAll('.pprev'), function (b) { b.addEventListener('click', function () { step(-1); }); });
    // Pointer label ("Next" / "Prev") on desktop
    [['.half.next', 'Next'], ['.half.prev', 'Prev']].forEach(function (h) {
      var el = root.querySelector(h[0]);
      el.addEventListener('pointermove', function (e) { if (!SET.cursorLabels || e.pointerType !== 'mouse') return; cur.textContent = h[1]; cur.style.transform = 'translate(' + (e.clientX + 14) + 'px,' + (e.clientY + 6) + 'px)'; cur.classList.add('on'); });
      el.addEventListener('pointerleave', function () { cur.classList.remove('on'); });
    });
    // Swipe left / right on touch screens
    var t0 = null;
    root.addEventListener('touchstart', function (e) { t0 = e.touches.length === 1 && !(strip && strip.contains(e.target)) ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }, { passive: true });
    root.addEventListener('touchmove', function (e) {
      if (!t0) return; var dx = e.touches[0].clientX - t0.x, dy = e.touches[0].clientY - t0.y;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) { t0 = null; swiped = Date.now(); step(dx < 0 ? 1 : -1); }
    }, { passive: true });
    var swiped = 0;
    root.addEventListener('click', function (e) { if (Date.now() - swiped < 450) { e.stopPropagation(); e.preventDefault(); } }, true);
    if (strip) {
      // The strip scrolls sideways (wheel, trackpad, drag, touch). Whichever thumbnail sits at the centre becomes the main image.
      strip.addEventListener('scroll', function () {
        var w = tw(), pos = Math.round(strip.scrollLeft / w);
        if (Date.now() < auto) return;
        if (pos < n * 0.5) { strip.scrollLeft += n * w; pos += n; } else if (pos >= n * 2.5) { strip.scrollLeft -= n * w; pos -= n; }   // loop round, unseen
        var k = ((pos % n) + n) % n;
        if (k !== i) show(k, true);
      }, { passive: true });
      root.addEventListener('wheel', function (e) { if (e.ctrlKey) return; e.preventDefault(); auto = 0; strip.scrollLeft += Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY; }, { passive: false });
      var drag = null, moved = false;
      strip.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; drag = { x: e.clientX, s: strip.scrollLeft }; moved = false; });
      addEventListener('pointermove', onDrag); addEventListener('pointerup', endDrag);
      strip.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b && !moved) show(+b.dataset.k); });
    }
    function onDrag(e) { if (!drag) return; var dx = e.clientX - drag.x; if (Math.abs(dx) > 4) { moved = true; strip.classList.add('drag'); auto = 0; strip.scrollLeft = drag.s - dx; } }
    function endDrag() { if (!drag) return; drag = null; strip.classList.remove('drag'); if (moved) { auto = Date.now() + 700; strip.scrollTo({ left: Math.round(strip.scrollLeft / tw()) * tw(), behavior: reduce.matches ? 'auto' : 'smooth' }); setTimeout(function () { moved = false; }, 0); } }
    var det = root.querySelector('#details');
    if (det) {
      root.querySelector('#detailsBtn').addEventListener('click', function () { det.classList.add('open'); root.querySelector('#detailsClose').focus(); });
      root.querySelector('#detailsClose').addEventListener('click', function () { det.classList.remove('open'); root.querySelector('#detailsBtn').focus(); });
    }
    function onResize() { if (strip) { auto = Date.now() + 300; strip.scrollLeft = (n + i) * tw(); } }
    addEventListener('resize', onResize);
    opts.first = true;
    show(i);
    viewer = {
      step: step, index: function () { return i; },
      closeDetails: function () { if (det && det.classList.contains('open')) { det.classList.remove('open'); return true; } return false; },
      destroy: function () { removeEventListener('resize', onResize); removeEventListener('pointermove', onDrag); removeEventListener('pointerup', endDrag); cur.classList.remove('on'); }
    };
  }

  /* ── Projects: drifting strips, or a list ── */
  var pv = { view: SET.projectsView === 'list' ? 'list' : 'image', type: 'All', order: ['selected', 'chronological', 'alphabetical'].indexOf(SET.projectsOrder) >= 0 ? SET.projectsOrder : 'selected', q: '' };
  function sorted() {
    var list = PROJECTS.filter(function (p) { return pv.type === 'All' || p.types.indexOf(pv.type) >= 0; });
    if (pv.order === 'alphabetical') list = list.slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
    if (pv.order === 'chronological') list = list.slice().sort(function (a, b) { return (parseInt(b.year, 10) || 0) - (parseInt(a.year, 10) || 0) || a.selected - b.selected; });
    return list;
  }
  var io = null;
  function mountProjects() {
    var types = ['All']; PROJECTS.forEach(function (p) { p.types.forEach(function (t) { if (types.indexOf(t) < 0) types.push(t); }); });
    var opt = function (group, v, label) { return '<button type="button" data-g="' + group + '" data-v="' + esc(v) + '" aria-pressed="' + (pv[group] === v) + '">' + esc(label || v) + '</button>'; };
    var html = '<section class="page projects"><div class="controls">' +
      '<div class="ctl"><span class="g">View</span><div class="opts">' + opt('view', 'image', 'Image') + opt('view', 'list', 'List') + '</div></div>' +
      '<div class="ctl"><span class="g">Type</span><div class="opts">' + types.map(function (t) { return opt('type', t); }).join('') + '</div></div>' +
      '<div class="ctl"><span class="g">Order</span><div class="opts">' + opt('order', 'selected', 'Selected') + opt('order', 'chronological', 'Chronological') + opt('order', 'alphabetical', 'Alphabetical') + '</div></div></div><div id="plist"></div></section>';
    app.innerHTML = html;
    app.querySelector('.controls').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; pv[b.dataset.g] = b.dataset.v; mountProjects(); });
    var host = app.querySelector('#plist'), list = sorted();
    if (pv.view === 'list') {
      host.innerHTML = '<div class="search"><label for="q">Search</label><input id="q" type="search" placeholder="Type your search here" autocomplete="off" value="' + esc(pv.q) + '"></div><div class="tbl" id="tbl"></div>';
      var tbl = host.querySelector('#tbl'), draw = function () {
        var q = pv.q.trim().toLowerCase();
        tbl.innerHTML = '<div class="tr th"><span>Index</span><span>Client</span><span>Project</span><span>Type</span><span>Services</span></div>' + list.filter(function (p) {
          return !q || (p.name + ' ' + p.types.join(' ') + ' ' + p.services.join(' ') + ' ' + p.year).toLowerCase().indexOf(q) >= 0;
        }).map(function (p, k) {
          return '<a class="tr" href="#p-' + p.id + '-1"><span>' + pad(k + 1) + '</span><span>' + esc(p.client) + '</span><span>' + esc(p.title) + '</span><span>' + esc(p.types.join(', ')) + '</span><span>' + esc(p.services.join(', ')) + '</span></a>';
        }).join('');
      };
      host.querySelector('#q').addEventListener('input', function (e) { pv.q = e.target.value; draw(); });
      draw();
      return;
    }
    var vw = innerWidth, still = reduce.matches || !(SET.marqueeSpeed > 0);
    host.innerHTML = list.map(function (p, k) {
      var one = p.ids.map(function (id, j) { return { id: id, w: Math.round(200 * ratio(id)), n: photoNo(p, id) }; });
      var width = one.reduce(function (s, o) { return s + o.w; }, 0), reps = still ? 1 : Math.max(1, Math.ceil(vw / width)), half = [];
      for (var r = 0; r < reps; r++) half = half.concat(one);
      var cells = (still ? half : half.concat(half)).map(function (o, j) {
        var dup = !still && j >= half.length;
        return '<a href="#p-' + p.id + '-' + o.n + '"' + (dup ? ' tabindex="-1" aria-hidden="true"' : '') + '><img data-src="' + thumb(o.id) + '" data-srcset="' + srcset(o.id) + '" sizes="' + o.w + 'px" width="' + o.w + '" height="200" alt="' + (dup ? '' : esc(alt(o.id))) + '" draggable="false" style="background:' + (MF[o.id].color || '#ddd') + '"></a>';
      }).join('');
      return '<article class="row"><div class="label"><span class="no">' + pad(k + 1) + '.</span><span class="ti">' + esc(p.name) + '</span>' +
        '<span class="ty"><span class="g">Type: </span>' + esc(p.types.join(', ')) + '</span><span class="se"><span class="g">Services: </span>' + esc(p.services.join(', ')) + '</span></div>' +
        '<div class="mq' + (still ? ' still' : '') + '"><div class="track" style="--dur:' + (still ? 0 : (width * reps / SET.marqueeSpeed).toFixed(2)) + 's">' + cells + '</div></div></article>';
    }).join('') || '<p style="padding:0 var(--m)" class="g">No projects of this type.</p>';
    // Strips load their images shortly before they scroll into view
    var load = function (row) { [].forEach.call(row.querySelectorAll('img[data-src]'), function (im) { im.srcset = im.dataset.srcset; im.src = im.dataset.src; im.removeAttribute('data-src'); }); };
    if (io) io.disconnect();
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { load(e.target); io.unobserve(e.target); } }); }, { rootMargin: '500px 0px' });
      [].forEach.call(host.querySelectorAll('.row'), function (r) { io.observe(r); });
    } else [].forEach.call(host.querySelectorAll('.row'), load);
  }
  function photoNo(p, id) { return p.ids.indexOf(id) + 1; }      // links count photos, so they mean the same on phone and desktop

  /* ── Information and Archive ── */
  function mountInfo() {
    var S = C.site || {};
    var bio = esc(S.bio || '').replace(/\[([^\]]+)\]/g, '<b>$1</b>');
    app.innerHTML = '<section class="page info"><p class="bio">' + bio + '</p>' +
      '<div class="contact"><span class="g">Contact</span><div>' + (S.contact || []).map(function (c) { return '<a href="' + esc(c.href) + '"' + (/^https?:/.test(c.href) ? ' target="_blank" rel="noopener"' : '') + '>' + esc(c.label) + '</a>'; }).join('') + '</div></div>' +
      '<h2>Selected Projects</h2><div class="tbl"><div class="tr th"><span>Client</span><span>Project</span><span>Type</span><span>Services</span></div>' +
      PROJECTS.map(function (p) { return '<a class="tr" href="#p-' + p.id + '-1"><span>' + esc(p.client) + '</span><span>' + esc(p.title) + '</span><span>' + esc(p.types.join(', ')) + '</span><span>' + esc(p.services.join(', ')) + '</span></a>'; }).join('') + '</div></section>';
  }
  function mountArchive() {
    var hide = C.archiveHide || [];
    app.innerHTML = '<section class="page"><div class="wall">' + PROJECTS.map(function (p) {
      return p.ids.filter(function (id) { return hide.indexOf(id) < 0; }).map(function (id) {
        return '<a href="#p-' + p.id + '-' + photoNo(p, id) + '"><img src="' + thumb(id) + '" width="' + MF[id].w + '" height="' + MF[id].h + '" alt="' + esc(alt(id)) + '" loading="lazy" style="background:' + (MF[id].color || '#ddd') + '"></a>';
      }).join('');
    }).join('') + '</div></section>';
  }

  /* ── Routing: #projects, #information, #archive, #p-<project>-<frame>; anything else is home ── */
  var homeAt = null;                   // photo id last seen on Home
  function route() {
    if (viewer) { viewer.destroy(); viewer = null; }
    var h = location.hash.replace(/^#/, ''), m = /^p-(.+)-(\d+)$/.exec(h), page = 'home';
    countEl.textContent = '';
    document.documentElement.scrollTop = 0; document.body.scrollTop = 0;
    if (m && byId[m[1]]) {
      page = 'project';
      var p = byId[m[1]];
      var pi = forScreen(p.items);
      mountViewer(pi, indexOfPhoto(pi, p.ids[+m[2] - 1]), { project: p, onChange: function (i) { try { history.replaceState(null, '', '#p-' + p.id + '-' + photoNo(p, pi[i].ids[0])); } catch (e) {} } });
      document.title = (p.name || 'Project') + ' | Struggle Projects';
    } else if (h === 'projects') { page = 'projects'; mountProjects(); document.title = 'Projects | Struggle Projects'; }
    else if (h === 'information') { page = 'information'; mountInfo(); document.title = 'Information | Struggle Projects'; }
    else if (h === 'archive') { page = 'archive'; mountArchive(); document.title = 'Archive | Struggle Projects'; }
    else { var hi = forScreen(HOME); mountViewer(hi, indexOfPhoto(hi, homeAt), { onChange: function (i) { homeAt = hi[i].ids[0]; } }); document.title = 'Struggle Projects'; }
    document.body.setAttribute('data-page', page);
    [].forEach.call(document.querySelectorAll('.nav a'), function (a) { var on = a.dataset.page === (page === 'project' ? 'projects' : page); a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  }
  addEventListener('hashchange', route);
  if (phone.addEventListener) phone.addEventListener('change', function () { if (viewer) route(); });   // turning the phone keeps the same photo
  document.getElementById('wordmark').addEventListener('click', function (e) { e.preventDefault(); homeAt = null; if (location.hash && location.hash !== '#') location.hash = ''; else route(); });
  addEventListener('keydown', function (e) {
    if (!viewer || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Escape') { viewer.closeDetails(); return; }
    if (e.key === 'ArrowRight') { e.preventDefault(); viewer.step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); viewer.step(-1); }
  });
  route();
  window.__sp = { index: function () { return viewer ? viewer.index() : -1; }, home: HOME, screens: forScreen(HOME), projects: PROJECTS };
})();
