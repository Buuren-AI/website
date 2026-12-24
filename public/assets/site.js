(function () {
  var doc = document.documentElement;
  doc.classList.remove('no-js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var L = doc.lang === 'en' ? 1 : 0;

  /* Header border bij scrollen */
  var header = document.querySelector('.site-header');
  function onScroll() { header && header.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Elementen rustig laten verschijnen */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* Knoppen vinken de juiste interesse in het formulier aan */
  document.querySelectorAll('[data-interest]').forEach(function (b) {
    b.addEventListener('click', function () {
      var input = document.querySelector('input[name="' + b.dataset.interest + '"]');
      if (input) input.checked = true;
    });
  });

  /* ---------- Mini-demo ---------- */
  var root = document.querySelector('.console');
  var D = window.BUUREN_DATA;
  if (!root || !D) return;

  var T = {
    pick: ['Kies een land', 'Choose a country'],
    regions: [['Noord-Amerika', 'Centraal-Amerika en Cariben', 'Zuid-Amerika'], ['North America', 'Central America and Caribbean', 'South America']],
    chance: ['Kans', 'Opportunity'], flow: ['Bestaande handel', 'Existing trade'], req: ['Producteisen', 'Product requirements'], step: ['Eerste stap', 'First step'],
    noChance: ['Voor deze combinatie hebben we nog geen kans uitgewerkt. Deel je plan, dan weten we waar we als eerste mee verder moeten.', 'We have not worked out an opportunity for this combination yet. Share your plan so we know what to cover next.'],
    flowText: ['Nederland importeerde in {y} voor {v} aan goederen uit {c}.', 'In {y} the Netherlands imported {v} in goods from {c}.'],
    q: {
      out: ['Wij werken in de sector {s} en willen zakendoen in {c}. Waar beginnen we?', 'We work in {s} and want to do business in {c}. Where do we begin?'],
      in: ['Wij komen uit {c}, werken in de sector {s} en willen naar Nederland. Waar beginnen we?', 'We are from {c}, work in {s} and want to enter the Netherlands. Where do we begin?']
    },
    checked: ['Vooraf opgesteld voorbeeld. Bronnen gecontroleerd op ', 'Prepared example. Sources checked on '],
    legal: ['Geen juridisch advies.', 'Not legal advice.'],
    source: ['Bron: ', 'Source: '],
    advIntro: [['Van antwoord naar keuze', 'De assistent geeft het overzicht. In een adviestraject bepalen we samen welke route bij jouw organisatie past. Dit zijn de vragen waar we mee beginnen.'], ['From answer to decision', 'The assistant provides the overview. In an advisory project we decide together which route fits your organisation. These are the questions we start with.']],
    advQ: [['Marktkeuze', 'Haalbaarheid', 'Aanpak'], ['Market choice', 'Feasibility', 'Approach']],
    adv2: ['Wat vraagt deze stap aan tijd, geld en mensen, en wanneer moet die zich terugverdienen?', 'What does this step require in time, money and people, and when should it pay off?'],
    adv3: ['Wat moet over 90 dagen bekend zijn om door te gaan, bij te sturen of te stoppen?', 'What must be known in 90 days to continue, adjust or stop?'],
    advEnd: ['Resultaat: een onderbouwde keuze en een plan voor de eerste 90 dagen.', 'Result: a well-founded decision and a plan for the first 90 days.'],
    locOut: ['Zakendoen in {c}', 'Doing business in {c}'],
    locNone: ['Voor dit land bouwen we de lokale kennis nog op. Heb je hier plannen? Dan horen we graag wat je nodig hebt.', 'We are still building local knowledge for this country. If you have plans here, we would like to hear what you need.'],
    locMx: [['Ons netwerk', 'We hebben eigen ervaring en contacten in Mexico en werken in het Nederlands, Engels en Spaans.'], ['Our network', 'We have first-hand experience and contacts in Mexico, and work in Dutch, English and Spanish.']],
    locNet: [['Ondersteuning ter plaatse', 'In Mexico hebben we eigen contacten. Voor andere landen bouwen we het netwerk stap voor stap op.'], ['Support on the ground', 'We have our own contacts in Mexico. For other countries we are building the network step by step.']],
    locNl: [['Zakendoen in Nederland', 'Nederland is onze thuismarkt. Nederlanders communiceren directer dan in veel landen in de regio gebruikelijk is. Een kritische vraag is meestal een teken van interesse.'], ['Doing business in the Netherlands', 'The Netherlands is our home market. The Dutch communicate more directly than is usual in many countries in the region. A critical question is usually a sign of interest.']],
    locNl2: [['Wat een Nederlandse partner wil weten', 'Kom met een duidelijke prijs, levertijd en bewijs dat je product aan de Europese eisen voldoet. Dat maakt een eerste gesprek concreet.'], ['What a Dutch partner wants to know', 'Bring a clear price, a delivery time and proof that your product meets EU requirements. That makes a first conversation concrete.']],
    legOut: ['Landen met een uitgewerkte kans in deze sector', 'Countries with an opportunity covered in this sector'],
    legIn: ['Handelscijfers met Nederland beschikbaar', 'Trade figures with the Netherlands available'],
    carry: ['Uit de demo: ', 'From the demo: '],
    nl: ['Nederland', 'Netherlands']
  };

  var S = { dir: 'out', c: '484', s: 'agri', layer: 'ai', region: 'all' };
  var $ = function (q) { return root.querySelector(q); };
  var qEl = $('.question'), panel = $('.panel'), noteEl = $('.note'), sel = $('.map select'), tip = $('.tip');
  var timers = [];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function name(id) { return D.COUNTRIES[id][L]; }
  function label(id) { var n = name(id).replace(/^(de|the) /, ''); return n; }
  function fill(t, o) { return t.replace(/\{(\w)\}/g, function (_, k) { return o[k]; }); }
  function sources(keys) {
    var list = keys.filter(Boolean).map(function (k) {
      var s = D.SRC[k];
      return s[1] ? '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[0][L]) + '</a>' : esc(s[0][L]);
    });
    return list.length ? '<span class="src">' + T.source[L] + list.join(', ') + '</span>' : '';
  }
  function fact(title, text, keys, when) {
    return '<div class="fact"><h4>' + esc(title) + (when ? ' <span class="when">' + esc(when) + '</span>' : '') + '</h4><p>' + esc(text) + '</p>' + sources(keys || []) + '</div>';
  }

  function question() {
    var own = D.Q[S.c] && D.Q[S.c][S.s];
    if (own) return own[S.dir][L];
    return fill(T.q[S.dir][L], { s: D.SECTORS[S.s][L].toLowerCase(), c: name(S.c) });
  }

  function aiLayer() {
    var out = [], agr = D.AGREEMENTS[D.COUNTRIES[S.c][3]];
    if (S.dir === 'out') {
      var o = D.OPP[S.c] && D.OPP[S.c][S.s];
      out.push(o ? fact(T.chance[L], o[L], o.slice(2)) : fact(T.chance[L], T.noChance[L]));
      out.push(fact(agr.t[L], agr.out[L], agr.sOut || agr.s, agr.w[L]));
      var r = D.REQ_OUT[S.c], rr = r && (r[S.s] || r.any);
      if (rr) out.push(fact(T.req[L], rr[L], [rr[2]]));
    } else {
      var f = D.FLOW[S.c];
      if (f) out.push(fact(T.flow[L], fill(T.flowText[L], { y: f[2], v: f[L], c: name(S.c) }), [f[3]]));
      out.push(fact(agr.t[L], agr.in[L], agr.sIn || agr.s, agr.w[L]));
      var q = D.REQ_IN[S.s] || D.REQ_IN_ANY;
      out.push(fact(T.req[L], q[L], [q[2]]));
    }
    var st = D.STEP[S.dir];
    out.push(fact(T.step[L], st[L], [st[2]]));
    return out.join('');
  }
  function adviceLayer() {
    var a = (D.ADVICE[S.s] || D.ADVICE.other)[S.dir === 'out' ? 0 : 1], n = T.advQ[L];
    return fact(T.advIntro[L][0], T.advIntro[L][1]) + fact(n[0], a[L]) + fact(n[1], T.adv2[L]) + fact(n[2], T.adv3[L] + ' ' + T.advEnd[L]);
  }
  function localLayer() {
    if (S.dir === 'in') return fact(T.locNl[L][0], T.locNl[L][1]) + fact(T.locNl2[L][0], T.locNl2[L][1]) + fact(T.locNet[L][0], S.c === '484' ? T.locMx[L][1] : T.locNet[L][1]);
    var l = D.LOCAL[S.c], title = fill(T.locOut[L], { c: name(S.c) });
    if (!l) return fact(title, T.locNone[L]) + fact(T.locNet[L][0], T.locNet[L][1]);
    var net = S.c === '484' ? T.locMx[L] : T.locNet[L];
    return fact(title, l[0][0][L] + ' ' + l[0][1][L], [l[1]]) + fact(net[0], net[1]);
  }

  function renderPanel(stagger) {
    panel.innerHTML = S.layer === 'ai' ? aiLayer() : S.layer === 'advice' ? adviceLayer() : localLayer();
    noteEl.textContent = T.checked[L] + D.CHECKED[L] + '. ' + T.legal[L];
    panel.style.minHeight = '';
    panel.setAttribute('aria-labelledby', 'layer-' + S.layer);
    root.querySelectorAll('.layers button').forEach(function (b) {
      var on = b.dataset.layer === S.layer;
      b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
    });
    if (!stagger || reduce) return;
    panel.querySelectorAll('.fact').forEach(function (el, i) {
      el.classList.add('wait');
      timers.push(setTimeout(function () { el.classList.remove('wait'); }, 120 + i * 170));
    });
  }

  function render(animate) {
    timers.forEach(clearTimeout); timers = [];
    root.querySelectorAll('[data-dir]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.dir === S.dir); });
    root.querySelectorAll('.chips [data-sector]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.sector === S.s); });
    sel.value = S.c;
    $('.map-foot b').textContent = S.dir === 'out' ? T.nl[L] + ' → ' + label(S.c) : label(S.c) + ' → ' + T.nl[L];
    $('.leg').textContent = S.dir === 'out' ? T.legOut[L] : T.legIn[L];
    if (globe) globe.paint();

    var q = question();
    if (!animate || reduce) { qEl.textContent = q; renderPanel(false); return; }
    /* De vraag typen; het antwoord volgt direct daarna */
    panel.style.minHeight = panel.offsetHeight + 'px'; panel.innerHTML = ''; noteEl.innerHTML = '&nbsp;';
    var i = 0;
    (function type() {
      i = Math.min(q.length, i + 3);
      qEl.innerHTML = esc(q.slice(0, i)) + '<span class="caret" aria-hidden="true"></span>';
      if (i < q.length) { timers.push(setTimeout(type, 22)); return; }
      timers.push(setTimeout(function () { qEl.textContent = q; renderPanel(true); }, 200));
    })();
  }

  /* ---------- Wereldbol ---------- */
  function makeGlobe() {
    var map = $('.map'), cv = $('.map canvas'), ctx = cv.getContext('2d');
    var base = document.createElement('canvas'), bx = base.getContext('2d');
    var proj = d3.geoOrthographic().clipAngle(90).precision(0.5);
    var grat = d3.geoGraticule().step([15, 15])();
    var NL = [5.3, 52.2], w = 0, h = 0, dpr = 1, geo = null, hover = null, dirty = true, visible = false, raf = 0, fly = 0;
    var V = { r: [55, -12], k: 1 };
    var VIEWS = { all: { r: [62, -14], k: 1 }, n: { r: [98, -46], k: 1.55 }, c: { r: [77, -16.5], k: 3.1 }, s: { r: [61, 19], k: 1.5 } };

    function point(id) { var c = D.COUNTRIES[id]; return [c[5], c[4]]; }
    function setProj() { proj.translate([w / 2, h * 0.5]).scale(Math.min(w, h * 0.8) * 0.5 * V.k).rotate([V.r[0], V.r[1], 0]); }
    function lit(id) { return S.dir === 'out' ? !!(D.OPP[id] && D.OPP[id][S.s]) : !!D.FLOW[id]; }

    function drawBase() {
      setProj();
      var path = d3.geoPath(proj, bx);
      bx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bx.clearRect(0, 0, w, h);
      function shape(o, fillc, stroke, lw) {
        bx.beginPath(); path(o);
        if (fillc) { bx.fillStyle = fillc; bx.fill(); }
        if (stroke) { bx.strokeStyle = stroke; bx.lineWidth = lw || 0.6; bx.stroke(); }
      }
      shape({ type: 'Sphere' }, '#111d38', 'rgba(143,184,255,.35)', 1);
      shape(grat, null, 'rgba(143,184,255,.08)');
      if (!geo) return;
      shape(geo.rest, '#1d2b4c', '#111d38');
      geo.am.features.forEach(function (f) {
        shape(f, f.id === S.c ? '#ffffff' : f.id === hover ? '#8fb8ff' : lit(f.id) ? '#5b83c9' : '#2f4673', '#111d38', 0.7);
      });
      shape(geo.nl, '#8fb8ff');
      /* Kleine landen krijgen een punt, zodat ze zichtbaar en aanklikbaar zijn */
      geo.small.forEach(function (id) {
        var p = seen(point(id)); if (!p) return;
        bx.beginPath(); bx.arc(p[0], p[1], id === S.c ? 4.5 : 3, 0, 7);
        bx.fillStyle = id === S.c ? '#fff' : id === hover ? '#8fb8ff' : lit(id) ? '#5b83c9' : '#4a659b'; bx.fill();
      });
    }
    function seen(ll) {
      var c = proj.invert([w / 2, h * 0.5]);
      return d3.geoDistance(ll, c) < Math.PI / 2 - 0.02 ? proj(ll) : null;
    }
    function draw(t) {
      if (dirty) { drawBase(); dirty = false; }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.drawImage(base, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var a = S.dir === 'out' ? NL : point(S.c), b = S.dir === 'out' ? point(S.c) : NL;
      var ip = d3.geoInterpolate(a, b), pts = [], i;
      for (i = 0; i <= 64; i++) pts.push(ip(i / 64));
      var path = d3.geoPath(proj, ctx);
      ctx.beginPath(); path({ type: 'LineString', coordinates: pts });
      ctx.strokeStyle = 'rgba(143,184,255,.55)'; ctx.lineWidth = 1.5; ctx.stroke();
      [a, b].forEach(function (p) {
        var xy = seen(p); if (!xy) return;
        ctx.beginPath(); ctx.arc(xy[0], xy[1], 3.5, 0, 7); ctx.fillStyle = '#8fb8ff'; ctx.fill();
        ctx.beginPath(); ctx.arc(xy[0], xy[1], 9, 0, 7); ctx.strokeStyle = 'rgba(143,184,255,.6)'; ctx.lineWidth = 1; ctx.stroke();
      });
      if (reduce) return;
      /* Lichtpunt dat de handelsrichting volgt */
      var u = (t % 2800) / 2800;
      for (i = 0; i < 14; i++) {
        var v = u - i * 0.008; if (v < 0) continue;
        var q = seen(ip(v)); if (!q) continue;
        ctx.beginPath(); ctx.arc(q[0], q[1], 3 - i * 0.17, 0, 7);
        ctx.fillStyle = 'rgba(255,255,255,' + (0.95 - i * 0.065) + ')'; ctx.fill();
      }
    }
    function loop(t) { raf = 0; draw(t); if (visible && !reduce) raf = requestAnimationFrame(loop); }
    function kick() { if (!raf) raf = requestAnimationFrame(loop); }
    function paint() { dirty = true; kick(); }

    function resize() {
      if (map.clientWidth === w && map.clientHeight === h) return;
      w = map.clientWidth; h = map.clientHeight; dpr = Math.min(window.devicePixelRatio || 1, 2);
      [cv, base].forEach(function (c) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); });
      paint();
    }
    function go(target) {
      var id = ++fly, f = { r: V.r.slice(), k: V.k }, t0 = performance.now(), ms = reduce ? 1 : 900;
      var dl = ((target.r[0] - f.r[0] + 540) % 360) - 180;
      (function step() {
        if (id !== fly) return;
        var t = Math.min(1, (performance.now() - t0) / ms), e = 1 - Math.pow(1 - t, 3);
        V.r = [f.r[0] + dl * e, f.r[1] + (target.r[1] - f.r[1]) * e]; V.k = f.k + (target.k - f.k) * e;
        paint();
        if (t < 1) requestAnimationFrame(step);
      })();
    }
    /* Overzicht: land en Nederland samen in beeld. Ingezoomd: land centreren en zoom behouden. */
    function focus() {
      var p = point(S.c);
      if (S.region !== 'all') { go({ r: [-p[0], -p[1]], k: VIEWS[S.region].k }); return; }
      var m = d3.geoInterpolate(p, NL)(0.42);
      go({ r: [-m[0], -Math.max(-10, Math.min(38, m[1]))], k: 1.12 });
    }
    function hit(x, y, tol) {
      if (!geo) return null;
      var best = null, bd = tol;
      geo.small.forEach(function (id) {
        var p = seen(point(id)); if (!p) return;
        var d = Math.hypot(p[0] - x, p[1] - y); if (d < bd) { bd = d; best = id; }
      });
      if (best) return best;
      var c = proj([V.r[0] * -1, V.r[1] * -1]);
      if (Math.hypot(x - c[0], y - c[1]) > proj.scale()) return null;
      var ll = proj.invert([x, y]);
      var f = geo.am.features.filter(function (g) { return d3.geoContains(g, ll); })[0];
      return f ? f.id : null;
    }

    var down = null;
    function pos(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    cv.addEventListener('pointerdown', function (e) { down = { p: pos(e), r: V.r.slice(), moved: false }; });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var p = pos(e), dx = p[0] - down.p[0], dy = p[1] - down.p[1];
      if (!down.moved && Math.hypot(dx, dy) < 6) return;
      down.moved = true; fly++; cv.classList.add('drag'); tip.classList.remove('on');
      var f = 57.3 / proj.scale();
      V.r = [down.r[0] + dx * f, e.pointerType === 'touch' ? down.r[1] : Math.max(-65, Math.min(55, down.r[1] - dy * f))];
      paint();
    });
    window.addEventListener('pointerup', function (e) {
      if (!down) return;
      var d = down; down = null; cv.classList.remove('drag');
      if (d.moved || e.target !== cv) return;
      var id = hit(d.p[0], d.p[1], e.pointerType === 'touch' ? 18 : 9);
      if (id) pick(id);
    });
    window.addEventListener('pointercancel', function () { down = null; cv.classList.remove('drag'); });
    cv.addEventListener('pointermove', function (e) {
      if (down || e.pointerType === 'touch') return;
      var p = pos(e), id = hit(p[0], p[1], 9);
      cv.classList.toggle('over', !!id);
      if (id !== hover) { hover = id; paint(); }
      tip.classList.toggle('on', !!id);
      if (id) {
        tip.textContent = label(id);
        tip.style.transform = 'translate(' + Math.min(p[0] + 14, w - tip.offsetWidth - 8) + 'px,' + (p[1] - 34) + 'px)';
      }
    });
    cv.addEventListener('pointerleave', function () { hover = null; tip.classList.remove('on'); paint(); });

    fetch('/assets/vendor/amerikas.json').then(function (r) { return r.json(); }).then(function (t) {
      var am = topojson.feature(t, t.objects.americas);
      geo = {
        am: am, nl: topojson.feature(t, t.objects.nl), rest: topojson.feature(t, t.objects.rest),
        small: am.features.filter(function (f) { return d3.geoArea(f) < 0.00035; }).map(function (f) { return f.id; })
      };
      paint();
    });
    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(map); else window.addEventListener('resize', resize);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) kick(); }).observe(map); else visible = true;
    resize();
    return { paint: paint, focus: focus, region: function (r) { if (r === 'all') focus(); else go(VIEWS[r]); } };
  }

  /* ---------- Bediening ---------- */
  Object.keys(T.regions[L]).forEach(function (i) {
    var g = document.createElement('optgroup'); g.label = T.regions[L][i];
    Object.keys(D.COUNTRIES).filter(function (id) { return D.COUNTRIES[id][2] === 'ncs'[i]; })
      .sort(function (a, b) { return label(a).localeCompare(label(b)); })
      .forEach(function (id) { g.appendChild(new Option(label(id), id)); });
    sel.appendChild(g);
  });

  var globe = window.d3 && window.topojson && window.fetch ? makeGlobe() : null;

  function pick(id) { S.c = id; render(true); if (globe) globe.focus(); }
  function setRegion(r) {
    S.region = r;
    root.querySelectorAll('[data-region]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.region === r); });
    if (globe) globe.region(r);
  }
  sel.addEventListener('change', function () { pick(sel.value); });
  root.querySelectorAll('[data-region]').forEach(function (b) { b.addEventListener('click', function () { setRegion(b.dataset.region); }); });
  root.querySelectorAll('[data-dir]').forEach(function (b) { b.addEventListener('click', function () { S.dir = b.dataset.dir; render(true); }); });
  root.querySelectorAll('.chips [data-sector]').forEach(function (b) { b.addEventListener('click', function () { S.s = b.dataset.sector; render(true); }); });

  function setLayer(l) { timers.forEach(clearTimeout); timers = []; S.layer = l; qEl.textContent = question(); renderPanel(true); }
  var layerBtns = [].slice.call(root.querySelectorAll('.layers button'));
  layerBtns.forEach(function (b, i) {
    b.addEventListener('click', function () { setLayer(b.dataset.layer); });
    b.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
      var n = layerBtns[(i + d + layerBtns.length) % layerBtns.length]; n.focus(); setLayer(n.dataset.layer);
    });
  });

  /* Knoppen elders op de pagina die een onderdeel van de demo openen */
  function toDemo() { started = true; root.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); }
  document.querySelectorAll('[data-open-layer]').forEach(function (b) { b.addEventListener('click', function () { toDemo(); setLayer(b.dataset.openLayer); }); });
  document.querySelectorAll('[data-open-sector]').forEach(function (b) { b.addEventListener('click', function () { toDemo(); 
    S.s = b.dataset.openSector; S.layer = 'ai';
    if (S.dir === 'out' && !(D.OPP[S.c] && D.OPP[S.c][S.s])) { S.c = '484'; setRegion('all'); }
    render(true);
   }); });

  /* Eigen vraag meenemen naar het aanmeldformulier */
  $('.own').addEventListener('submit', function (e) {
    e.preventDefault();
    var form = document.querySelector('form.form'), txt = $('.own input').value.trim();
    if (!txt) { $('.own input').focus(); return; }
    var route = $('.map-foot b').textContent, sector = D.SECTORS[S.s][L];
    form.elements.question.value = txt;
    form.elements.demo.value = route + ' | ' + sector;
    form.elements.assistant.checked = true;
    var c = form.querySelector('.carry'); c.hidden = false; c.textContent = T.carry[L] + route + ', ' + sector.toLowerCase();
    form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    form.elements.name.focus({ preventScroll: true });
  });

  var started = false;
  render(false); setRegion('all');
  if (!reduce && 'IntersectionObserver' in window) {
    var first = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      first.disconnect(); if (!started) { started = true; render(true); }
    }, { threshold: 0.35 });
    first.observe($('.talk'));
  }
})();
