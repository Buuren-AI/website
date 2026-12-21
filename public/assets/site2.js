(function () {
  var doc = document.documentElement;
  doc.classList.remove('no-js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lang = doc.lang === 'en' ? 'en' : 'nl';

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
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* Productknoppen kiezen de juiste interesse in het formulier */
  document.querySelectorAll('[data-interest]').forEach(function (b) {
    b.addEventListener('click', function () {
      var input = document.querySelector('input[name="interest"][value="' + b.dataset.interest + '"]');
      if (input) input.checked = true;
    });
  });

  /* ---------- Productdemo met visual ---------- */
  var DEMO = {
    nl: {
      trade: {
        q: 'We willen houten tuinmeubelen uit Vietnam importeren. Wat moeten we regelen?',
        working: 'Regels voor hout, Vietnam en EU-import doorzoeken…',
        done: '3 aandachtspunten gevonden · bronnen gecontroleerd op 20 dec 2026',
        items: [
          { t: 'Ontbossingsverordening (EUDR)', w: 'Vanaf 30 dec 2026', p: 'Hout valt onder de EUDR. Je dient een due diligence-verklaring in voordat de meubels op de EU-markt komen, met de geolocatie van de houtkap.', s: ['Verordening (EU) 2023/1115', 'gewijzigd dec 2025'] },
          { t: 'Tarief en oorsprong', p: 'Met een geldig oorsprongsbewijs kan het voordeeltarief van de handelsovereenkomst EU-Vietnam gelden. Controleer eerst de juiste GN-code.', s: ['Handelsovereenkomst EU-Vietnam', 'TARIC'] },
          { t: 'Documenten per zending', p: 'Handelsfactuur, paklijst, oorsprongsbewijs en het referentienummer van je EUDR-verklaring in de douaneaangifte.', s: ['Douane Nederland', 'Verordening (EU) 2023/1115, art. 26'] }
        ]
      },
      radar: {
        q: 'Wij importeren staal voor onze productie en zijn ISO 9001-gecertificeerd. Wat komt er op ons af?',
        working: 'Wetgeving, normen en ingangsdata voor jouw profiel nagaan…',
        done: '2 wijzigingen met actie · bronnen gecontroleerd op 20 dec 2026',
        items: [
          { t: 'CBAM-aangifte over 2026', w: 'Uiterlijk 30 sep 2027', p: 'Importeer je meer dan 50 ton staal per jaar, dan heb je de status van erkend CBAM-aangever nodig en doe je jaarlijks aangifte van de ingebedde emissies.', s: ['Verordening (EU) 2023/956', 'CBAM-omnibus 2025'] },
          { t: 'Herziening ISO 9001', w: 'Gepubliceerd 16 sep 2026', p: 'De nieuwe versie van ISO 9001 is verschenen. Je certificaat moet binnen de overgangsperiode over. Actie: plan een verschilanalyse met je certificerende instelling.', s: ['ISO 9001:2026', 'overgangsregeling IAF'] }
        ]
      }
    },
    en: {
      trade: {
        q: 'We want to import wooden garden furniture from Vietnam. What do we need to arrange?',
        working: 'Searching rules for timber, Vietnam and EU imports…',
        done: '3 points found · sources checked on 20 Dec 2026',
        items: [
          { t: 'Deforestation Regulation (EUDR)', w: 'From 30 Dec 2026', p: 'Timber falls under the EUDR. You file a due diligence statement before the furniture is placed on the EU market, including the geolocation of the harvest.', s: ['Regulation (EU) 2023/1115', 'amended Dec 2025'] },
          { t: 'Tariff and origin', p: 'With valid proof of origin, the preferential rate under the EU-Vietnam trade agreement may apply. Check the correct CN code first.', s: ['EU-Vietnam trade agreement', 'TARIC'] },
          { t: 'Documents per shipment', p: 'Commercial invoice, packing list, proof of origin and the reference number of your EUDR statement in the customs declaration.', s: ['Dutch Customs', 'Regulation (EU) 2023/1115, art. 26'] }
        ]
      },
      radar: {
        q: 'We import steel for our production and are ISO 9001 certified. What is coming our way?',
        working: 'Checking legislation, standards and dates for your profile…',
        done: '2 changes requiring action · sources checked on 20 Dec 2026',
        items: [
          { t: 'CBAM declaration for 2026', w: 'By 30 Sep 2027', p: 'If you import more than 50 tonnes of steel a year, you need authorised CBAM declarant status and file an annual declaration of embedded emissions.', s: ['Regulation (EU) 2023/956', 'CBAM omnibus 2025'] },
          { t: 'ISO 9001 revision', w: 'Published 16 Sep 2026', p: 'The new edition of ISO 9001 is out. Your certificate must move over within the transition period. Action: plan a gap analysis with your certification body.', s: ['ISO 9001:2026', 'IAF transition rules'] }
        ]
      }
    }
  }[lang];

  var VIS = {
    nl: {
      trade: { from: 'Vietnam', to: 'Nederland', cap: 'Herkomst', route: 'Route', mode: 'Import · hout (GN 9403)' },
      radar: {
        today: 'Vandaag',
        events: [
          { d: '1 jan 2026', t: 'CBAM: definitieve fase gestart', past: true },
          { d: '16 sep 2026', t: 'ISO 9001:2026 gepubliceerd', past: true },
          { d: '30 sep 2027', t: 'Eerste CBAM-jaaraangifte', act: true },
          { d: '30 sep 2029', t: 'Einde overgang ISO 9001:2015', act: true }
        ]
      }
    },
    en: {
      trade: { from: 'Vietnam', to: 'Netherlands', cap: 'Origin', route: 'Route', mode: 'Import · timber (CN 9403)' },
      radar: {
        today: 'Today',
        events: [
          { d: '1 Jan 2026', t: 'CBAM: definitive phase started', past: true },
          { d: '16 Sep 2026', t: 'ISO 9001:2026 published', past: true },
          { d: '30 Sep 2027', t: 'First annual CBAM declaration', act: true },
          { d: '30 Sep 2029', t: 'ISO 9001:2015 transition ends', act: true }
        ]
      }
    }
  }[lang];

  var demo = document.querySelector('.demo');
  if (!demo) return;
  var qEl = demo.querySelector('.ask .q');
  var statusEl = demo.querySelector('.status');
  var statusText = statusEl.querySelector('.st');
  var list = demo.querySelector('.items');
  var tabs = demo.querySelectorAll('.tab');
  var visual = demo.querySelector('.visual');
  var timers = [];
  var current = 'trade';
  var visible = false, started = false, idle = false;

  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function clear() { timers.forEach(clearTimeout); timers = []; }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- Wereldbol ---------- */
  var G = null;
  if (visual && window.d3 && window.topojson) {
    G = (function () {
      var canvas = visual.querySelector('canvas');
      var ctx = canvas.getContext('2d');
      var cs = getComputedStyle(demo);
      var col = function (n, d) { return (cs.getPropertyValue(n) || '').trim() || d; };
      var C = {
        sea: col('--globe-sea', '#f3f5f8'), land: col('--globe-land', '#dfe3ea'), edge: col('--globe-edge', '#ffffff'),
        from: col('--globe-from', '#1b2a49'), to: col('--globe-to', '#637089'), arc: col('--globe-arc', '#1b2a49'), rim: col('--globe-rim', '#e3e6ec')
      };
      var proj = d3.geoOrthographic().clipAngle(90).precision(0.4);
      var path = d3.geoPath(proj, ctx);
      var countries = null, vn = null, nl = null;
      var S = { rot: [-20, -38], k: 1, hi: [], arc: 0 };
      var size = 0, raf = null, spin = false;
      var VN = [106.3, 16.2], NL = [5.3, 52.2];

      fetch('/assets/vendor/countries-110m.json').then(function (r) { return r.json(); }).then(function (topo) {
        countries = topojson.feature(topo, topo.objects.countries).features;
        countries.forEach(function (f) { if (f.id === '704') vn = f; if (f.id === '528') nl = f; });
        draw();
      });

      function resize() {
        var w = canvas.clientWidth; if (!w) return;
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = w * dpr; canvas.height = w * dpr; size = w;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        draw();
      }
      window.addEventListener('resize', resize);

      function draw() {
        if (!size) return;
        var r = size / 2 * 0.86;
        proj.translate([size / 2, size / 2]).scale(r * S.k).rotate([S.rot[0], S.rot[1], 0]);
        ctx.clearRect(0, 0, size, size);
        ctx.save();
        var win = Math.min(r * S.k, size / 2 - 2);
        ctx.beginPath(); ctx.arc(size / 2, size / 2, win, 0, 2 * Math.PI);
        ctx.lineWidth = 1; ctx.strokeStyle = C.rim; ctx.stroke();
        ctx.clip();
        ctx.beginPath(); ctx.arc(size / 2, size / 2, r * S.k, 0, 2 * Math.PI);
        ctx.fillStyle = C.sea; ctx.fill();
        if (countries) {
          ctx.beginPath(); countries.forEach(function (f) { path(f); });
          ctx.fillStyle = C.land; ctx.fill();
          ctx.lineWidth = 0.6; ctx.strokeStyle = C.edge; ctx.stroke();
          if (S.hi.indexOf('vn') > -1 && vn) { ctx.beginPath(); path(vn); ctx.fillStyle = C.from; ctx.fill(); }
          if (S.hi.indexOf('nl') > -1 && nl) { ctx.beginPath(); path(nl); ctx.fillStyle = C.to; ctx.fill(); }
        }
        if (S.arc > 0) {
          var ip = d3.geoInterpolate(VN, NL), pts = [];
          for (var i = 0; i <= 60 * S.arc; i++) pts.push(ip(i / 60));
          ctx.beginPath(); path({ type: 'LineString', coordinates: pts });
          ctx.lineWidth = 1.8; ctx.strokeStyle = C.arc; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
          [VN, S.arc >= 1 ? NL : null].forEach(function (p) {
            if (!p) return; var xy = proj(p); if (!xy) return;
            ctx.beginPath(); ctx.arc(xy[0], xy[1], 3.5, 0, 2 * Math.PI); ctx.fillStyle = C.arc; ctx.fill();
            ctx.beginPath(); ctx.arc(xy[0], xy[1], 7, 0, 2 * Math.PI); ctx.strokeStyle = C.arc; ctx.lineWidth = 1; ctx.globalAlpha = .35; ctx.stroke(); ctx.globalAlpha = 1;
          });
        }
        ctx.restore();
      }

      var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
      function loop() {
        if (spin) { S.rot[0] -= 0.12; draw(); }
        raf = requestAnimationFrame(loop);
      }
      function to(target, ms) {
        var from = { rot: S.rot.slice(), k: S.k, arc: S.arc }, t0 = performance.now();
        return new Promise(function (res) {
          (function step(now) {
            var t = Math.min(1, (now - t0) / ms), e = ease(t);
            if (target.rot) { S.rot[0] = from.rot[0] + (target.rot[0] - from.rot[0]) * e; S.rot[1] = from.rot[1] + (target.rot[1] - from.rot[1]) * e; }
            if (target.k != null) S.k = from.k + (target.k - from.k) * e;
            if (target.arc != null) S.arc = from.arc + (target.arc - from.arc) * e;
            draw();
            if (t < 1) requestAnimationFrame(step); else res();
          })(t0);
        });
      }
      return {
        resize: resize,
        reset: function () { S.rot = [-20, -38]; S.k = 1; S.hi = []; S.arc = 0; draw(); },
        spin: function (on) { spin = on; if (on && !raf) loop(); },
        to: to,
        hi: function (h) { S.hi = h; draw(); },
        final: function () { S.rot = [-58, -36]; S.k = 1.25; S.hi = ['vn', 'nl']; S.arc = 1; draw(); },
        VN: VN
      };
    })();
    G.resize();
  }

  var cap = visual && visual.querySelector('.vis-cap');
  var tl = visual && visual.querySelector('.timeline');
  function setCap(a, b) { if (cap) cap.innerHTML = '<span>' + esc(a) + '</span><b>' + esc(b) + '</b>'; }

  function buildTimeline(instant) {
    if (!tl) return;
    var r = VIS.radar;
    tl.innerHTML = r.events.map(function (e, i) {
      var html = '<li class="ev' + (e.past ? ' past' : '') + (e.act ? ' act' : '') + (instant ? ' show' : '') + '"><span class="d">' + esc(e.d) + '</span><span class="t">' + esc(e.t) + '</span></li>';
      if (i === 1) html += '<li class="now' + (instant ? ' show' : '') + '"><span class="d">' + esc(r.today) + '</span></li>';
      return html;
    }).join('');
  }

  function setMode(key) {
    if (!visual) return;
    visual.classList.toggle('mode-trade', key === 'trade');
    visual.classList.toggle('mode-radar', key === 'radar');
  }

  function itemHTML(it, i) {
    return '<div class="item"><span class="num">' + (i + 1) + '</span><div>' +
      '<h4>' + esc(it.t) + (it.w ? ' <span class="when">' + esc(it.w) + '</span>' : '') + '</h4>' +
      '<p>' + esc(it.p) + '</p>' +
      it.s.map(function (s) { return '<span class="src">' + esc(s) + '</span> '; }).join('') +
      '</div></div>';
  }

  function select(key) {
    current = key;
    tabs.forEach(function (t) { t.setAttribute('aria-selected', t.dataset.key === key ? 'true' : 'false'); });
    setMode(key);
  }

  function showFinal(key) {
    var d = DEMO[key];
    select(key);
    qEl.textContent = d.q;
    statusEl.style.visibility = 'visible';
    statusEl.classList.add('done');
    statusText.textContent = d.done;
    list.innerHTML = d.items.map(itemHTML).join('');
    list.querySelectorAll('.item').forEach(function (el) { el.classList.add('show'); });
    if (key === 'trade') { if (G) G.final(); setCap(VIS.trade.route, VIS.trade.from + ' → ' + VIS.trade.to); }
    else { buildTimeline(true); }
  }

  function play(key) {
    clear();
    var d = DEMO[key];
    select(key);
    list.innerHTML = '';
    statusEl.classList.remove('done');
    statusText.textContent = '';
    statusEl.style.visibility = 'hidden';
    qEl.innerHTML = '<span class="caret"></span>';
    if (key === 'trade' && G) { G.reset(); G.spin(true); setCap(VIS.trade.mode, '…'); }
    if (key === 'radar') buildTimeline(false);
    var i = 0;
    (function type() {
      i++;
      qEl.innerHTML = esc(d.q.slice(0, i)) + '<span class="caret"></span>';
      if (i < d.q.length) { later(type, 16 + Math.random() * 26); return; }
      later(function () {
        qEl.textContent = d.q;
        statusEl.style.visibility = 'visible';
        statusText.textContent = d.working;
        list.innerHTML = d.items.map(itemHTML).join('');
        var items = list.querySelectorAll('.item');
        var step = 1100, first = 1400;
        if (key === 'trade' && G) {
          G.spin(false);
          G.to({ rot: [-G.VN[0], -G.VN[1]], k: 2.1 }, 1300).then(function () { G.hi(['vn']); setCap(VIS.trade.cap, VIS.trade.from); });
          later(function () {
            G.hi(['vn', 'nl']);
            G.to({ rot: [-58, -36], k: 1.25 }, 1300).then(function () { return G.to({ arc: 1 }, 1100); })
              .then(function () { setCap(VIS.trade.route, VIS.trade.from + ' → ' + VIS.trade.to); });
          }, first + step);
        }
        if (key === 'radar' && tl) {
          tl.querySelectorAll('li').forEach(function (li, n) { later(function () { li.classList.add('show'); }, 300 + n * 380); });
        }
        items.forEach(function (el, n) { later(function () { el.classList.add('show'); }, first + n * step); });
        later(function () { statusEl.classList.add('done'); statusText.textContent = d.done; }, first + items.length * step);
        later(function () {
          var next = key === 'trade' ? 'radar' : 'trade';
          if (visible) { play(next); } else { idle = true; current = next; }
        }, first + items.length * step + 6500);
      }, 350);
    })();
  }

  tabs.forEach(function (t) {
    t.addEventListener('click', function () { if (reduce) { showFinal(t.dataset.key); } else { play(t.dataset.key); } });
  });

  if (reduce || !('IntersectionObserver' in window)) { showFinal('trade'); return; }

  new IntersectionObserver(function (entries) {
    visible = entries[0].isIntersecting;
    if (visible && (!started || idle)) { started = true; idle = false; play(current); }
  }, { threshold: 0.3 }).observe(demo);
})();
