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

  /* ---------- Productdemo ---------- */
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

  var demo = document.querySelector('.demo');
  if (!demo) return;
  var qEl = demo.querySelector('.ask .q');
  var statusEl = demo.querySelector('.status');
  var statusText = statusEl.querySelector('.st');
  var list = demo.querySelector('.items');
  var tabs = demo.querySelectorAll('.tab');
  var timers = [];
  var current = 'trade';
  var visible = false;
  var started = false;
  var idle = false;

  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function clear() { timers.forEach(clearTimeout); timers = []; }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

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
  }

  function showFinal(key) {
    var d = DEMO[key];
    select(key);
    qEl.textContent = d.q;
    statusEl.classList.add('done');
    statusText.textContent = d.done;
    list.innerHTML = d.items.map(itemHTML).join('');
    list.querySelectorAll('.item').forEach(function (el) { el.classList.add('show'); });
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
    var i = 0;
    (function type() {
      i++;
      qEl.innerHTML = esc(d.q.slice(0, i)) + '<span class="caret"></span>';
      if (i < d.q.length) { later(type, 18 + Math.random() * 30); return; }
      later(function () {
        qEl.textContent = d.q;
        statusEl.style.visibility = 'visible';
        statusText.textContent = d.working;
        list.innerHTML = d.items.map(itemHTML).join('');
        var items = list.querySelectorAll('.item');
        items.forEach(function (el, n) { later(function () { el.classList.add('show'); }, 900 + n * 900); });
        later(function () {
          statusEl.classList.add('done');
          statusText.textContent = d.done;
        }, 900 + items.length * 900);
        later(function () { var next = key === 'trade' ? 'radar' : 'trade'; if (visible) { play(next); } else { idle = true; current = next; } }, 900 + items.length * 900 + 6000);
      }, 400);
    })();
  }

  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      if (reduce) { showFinal(t.dataset.key); } else { play(t.dataset.key); }
    });
  });

  if (reduce || !('IntersectionObserver' in window)) { showFinal('trade'); return; }

  new IntersectionObserver(function (entries) {
    visible = entries[0].isIntersecting;
    if (visible && (!started || idle)) { started = true; idle = false; play(current); }
  }, { threshold: 0.3 }).observe(demo);
})();
