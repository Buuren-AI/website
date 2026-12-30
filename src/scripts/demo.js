import { linePath, LANES } from '../lib/line.js';

const calm = matchMedia('(prefers-reduced-motion: reduce)');
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);

/** Laat taken en de lijn vloeiend naar hun nieuwe baan bewegen. */
function mover(flow) {
  const items = [...flow.querySelectorAll('li')];
  const [h, v] = ['.line-h path', '.line-v path'].map((q) => flow.querySelector(q));
  let cur = items.map((li) => +li.style.getPropertyValue('--l'));
  let raf;
  const paint = () => {
    items.forEach((li, i) => li.style.setProperty('--l', cur[i].toFixed(3)));
    h.setAttribute('d', linePath(cur));
    v.setAttribute('d', linePath(cur, true));
  };
  return (to, stagger = 0) => {
    cancelAnimationFrame(raf);
    if (calm.matches || document.hidden) { cur = [...to]; return paint(); }
    const from = [...cur], start = performance.now(), dur = 420;
    const tick = (now) => {
      let busy = false;
      cur = from.map((f, i) => {
        const p = Math.min(1, Math.max(0, (now - start - i * stagger) / dur));
        if (p < 1) busy = true;
        return f + (to[i] - f) * (1 - (1 - p) ** 4);
      });
      paint();
      if (busy) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  };
}

function start(root) {
  const { copy: d, app, lanes: names, waitlist, scenarios } = JSON.parse(root.querySelector('script').textContent);
  const $ = (q) => root.querySelector(q);
  const flow = $('[data-flow]'), panel = $('[data-panel]'), actions = $('[data-actions]');
  const nodes = [...flow.querySelectorAll('[data-task]')];
  const move = mover(flow);
  let timer, s;
  const sc = () => scenarios[s.key];
  const fresh = (key) => ({ key, stage: 0, max: 0, sel: 0, lanes: scenarios[key].tasks.map((x) => x.lane), step: 0, log: [], answer: null });
  const btn = (act, label, quiet) => `<button type="button" class="btn${quiet ? ' quiet' : ''}" data-act="${act}">${label}</button>`;

  function drawNodes() {
    sc().tasks.forEach((task, i) => {
      const b = nodes[i], l = s.lanes[i], li = b.parentElement;
      b.querySelector('.node-name').textContent = task.name;
      b.querySelector('.node-owner').textContent = task.owner;
      b.querySelector('.node-lane').textContent = s.stage ? names[l] : '';
      li.dataset.lane = s.stage ? LANES[l] : '';
      li.dataset.state = s.stage === 2 ? (i < s.step ? 'done' : i === s.step ? 'now' : 'todo') : '';
      const target = s.stage === 3 && i === sc().improve.task;
      b.setAttribute('aria-pressed', String((s.stage === 1 && i === s.sel) || target));
      b.disabled = s.stage !== 1;
    });
  }

  function inspector() {
    const task = sc().tasks[s.sel], l = s.lanes[s.sel], own = l === task.lane;
    return `<div class="ins-main"><h4 class="ins-title">${task.name}</h4>
      <div class="move" role="group" aria-label="${d.move}">${names.map((n, i) => `<button type="button" class="${LANES[i]}" data-move="${i}" aria-pressed="${i === l}">${n}</button>`).join('')}</div>
      <p><strong>${own ? d.suggested : d.whyMoved}.</strong> ${task[LANES[l]]}</p></div>
      <dl><div><dt>${app.owner}</dt><dd>${fill(d.acts[l], { o: task.owner })}.</dd></div><div><dt>${app.rule}</dt><dd>${task.rule}</dd></div></dl>`;
  }

  function running() {
    const { tasks } = sc(), over = s.step >= tasks.length;
    const rows = s.log.map((i) => `<li class="${LANES[s.lanes[i]]}"><b>${fill(d.acts[s.lanes[i]], { o: tasks[i].owner })}</b><span>${tasks[i].out}</span></li>`);
    let now = '';
    if (!over) {
      const l = s.lanes[s.step], task = tasks[s.step];
      now = `<div class="now"><h4 class="ins-title">${task.name}</h4><p>${l === 2 ? d.running : fill(d.waiting[l], { o: task.owner })}</p>${l === 2 ? '' : btn('next', d.next[l])}</div>`;
    } else now = `<div class="now"><h4 class="ins-title">${d.finished}</h4>${btn('improve', d.toImprove)}</div>`;
    return `${now}<ol class="log" tabindex="0" aria-label="${d.stages[2]}">${rows.reverse().join('')}</ol>`;
  }

  function improve() {
    const { task, to, why } = sc().improve, tasks = sc().tasks;
    const l = s.before ?? s.lanes[task];
    const count = (k) => s.lanes.filter((x) => x === k).length;
    let left;
    if (s.answer || l === to) left = `<p>${s.answer === 'yes' ? d.accepted : s.answer === 'no' ? d.kept : d.already}</p>`;
    else left = `<p class="shift"><span class="chip ${LANES[l]}">${names[l]}</span> ${d.to} <span class="chip ${LANES[to]}">${names[to]}</span></p><p>${why}</p><div class="row">${btn('yes', d.accept)}${btn('no', d.keep, true)}</div>`;
    const sum = s.answer || l === to ? `<div class="sum"><h4 class="ins-title">${d.sumH}</h4><p>${fill(d.sum, { h: count(0), t: count(1), a: count(2), n: tasks.length })}</p><p>${d.want}</p><div class="row"><a class="btn" href="${waitlist.href}">${waitlist.label}</a>${btn('again', d.again, true)}</div></div>` : '';
    return `<div class="ins-main"><h4 class="ins-title">${tasks[task].name}</h4>${left}</div>${sum}`;
  }

  function draw(stagger) {
    const st = s.stage, c = [d.s1, d.s2, d.s3, d.s4][st];
    root.dataset.stage = st;
    $('[data-title]').textContent = sc().title;
    $('[data-h]').textContent = c.h;
    $('[data-p]').textContent = c.p;
    root.querySelectorAll('[data-goto]').forEach((b, i) => { b.disabled = i > s.max; i === st ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
    drawNodes();
    move(st ? s.lanes : s.lanes.map(() => 1), stagger);
    const moved = s.lanes.some((l, i) => l !== sc().tasks[i].lane);
    actions.innerHTML = st === 0 ? btn('split', d.s1.go) : st === 1 ? btn('run', d.s2.go) + (moved ? btn('reset', d.reset, true) : '') : st === 2 && s.step < s.lanes.length ? btn('skip', d.skip, true) : '';
    panel.innerHTML = st === 0 ? `<blockquote><p>“${sc().quote}”</p><footer>${sc().who}</footer></blockquote>` : st === 1 ? inspector() : st === 2 ? running() : improve();
    clearTimeout(timer);
    if (st === 2 && s.lanes[s.step] === 2) timer = setTimeout(advance, calm.matches ? 300 : 1100);
  }

  function advance() {
    s.log.push(s.step++);
    const had = panel.contains(document.activeElement) || document.activeElement === document.body;
    draw();
    if (had) panel.querySelector('.now .btn')?.focus({ preventScroll: true });
  }
  function go(stage, stagger) {
    if (stage === 2) Object.assign(s, { step: 0, log: [] });
    if (stage === 3) Object.assign(s, { answer: null, before: undefined });
    s.stage = stage; s.max = Math.max(s.max, stage);
    draw(stagger);
    $('[data-h]').focus({ preventScroll: true });
    // Zet de blueprint in beeld als de kop te hoog of te laag staat.
    const top = $('.demo-head').getBoundingClientRect().top;
    if (top < 70 || top > innerHeight * 0.3) $('.demo-head').scrollIntoView({ block: 'start', behavior: calm.matches ? 'auto' : 'smooth' });
  }

  const acts = {
    split: () => go(1, 70),
    run: () => go(2),
    next: advance,
    skip: () => { while (s.step < s.lanes.length) s.log.push(s.step++); draw(); panel.querySelector('.btn')?.focus({ preventScroll: true }); },
    improve: () => go(3),
    reset: () => { s.lanes = sc().tasks.map((x) => x.lane); draw(); $('[data-act="run"]').focus({ preventScroll: true }); },
    yes: () => { const { task, to } = sc().improve; s.before = s.lanes[task]; s.lanes[task] = to; s.answer = 'yes'; draw(); panel.querySelector('.btn')?.focus({ preventScroll: true }); },
    no: () => { s.answer = 'no'; draw(); panel.querySelector('.btn')?.focus({ preventScroll: true }); },
    again: () => { s = fresh(s.key); go(0); },
  };

  root.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    const { act, task, move: to, goto: g } = b.dataset;
    if (act) acts[act]();
    else if (g !== undefined) go(+g);
    else if (task !== undefined) {
      s.sel = +task; draw();
      // Houd de gekozen taak zichtbaar boven het vaste paneel op een telefoon.
      const over = b.getBoundingClientRect().bottom - panel.getBoundingClientRect().top;
      if (matchMedia('(max-width: 899px)').matches && over > -8) scrollBy({ top: over + 16, behavior: calm.matches ? 'auto' : 'smooth' });
    } else if (to !== undefined) { s.lanes[s.sel] = +to; draw(); $(`[data-move="${to}"]`).focus({ preventScroll: true }); }
  });
  root.addEventListener('change', (e) => { if (e.target.name === 'scenario') { s = fresh(e.target.value); draw(); } });

  // Terugknop van de browser kan een ander rondje aangevinkt laten; volg wat er staat.
  s = fresh($('input[name="scenario"]:checked')?.value ?? root.dataset.scenario);
  draw();
}

document.querySelectorAll('[data-demo]').forEach(start);
