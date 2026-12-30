// Toont pas een bevestiging als de server de aanmelding echt heeft aangenomen.
document.querySelectorAll('[data-waitlist]').forEach((form) => {
  const err = JSON.parse(form.dataset.errors);
  const done = form.nextElementSibling;
  const el = form.elements;
  const button = form.querySelector('button[type="submit"]');
  const label = button.textContent;
  const sendErr = form.querySelector('[data-send]');
  form.noValidate = true;

  const checks = {
    name: [el.naam, () => (el.naam.value.trim() ? '' : err.name)],
    email: [el.email, () => (!el.email.value.trim() ? err.email : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.email.value.trim()) ? '' : err.emailBad)],
    type: [form.querySelector('[name="type"]'), () => (el.type.value ? '' : err.type)],
    consent: [el.toestemming, () => (el.toestemming.checked ? '' : err.consent)],
  };
  const check = (k) => {
    const [input, test] = checks[k], msg = test();
    form.querySelector(`#e-${k}`).textContent = msg;
    (k === 'type' ? form.querySelectorAll('[name="type"]') : [input]).forEach((x) => (msg ? x.setAttribute('aria-invalid', 'true') : x.removeAttribute('aria-invalid')));
    return !msg;
  };
  let tried = false;
  form.addEventListener('input', () => { if (tried) Object.keys(checks).forEach(check); });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (button.getAttribute('aria-disabled') === 'true') return;
    tried = true;
    sendErr.textContent = '';
    const bad = Object.keys(checks).filter((k) => !check(k));
    if (bad.length) return checks[bad[0]][0].focus();
    button.setAttribute('aria-disabled', 'true');
    button.textContent = form.dataset.busy;
    try {
      const res = await fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'text/html, application/json' }, body: new URLSearchParams(new FormData(form)) });
      if (!res.ok) throw new Error(String(res.status));
      const h = done.querySelector('h3');
      h.textContent = done.dataset.h.replace('{name}', () => el.naam.value.trim());
      done.querySelector('p').textContent = done.dataset.p.replace('{email}', () => el.email.value.trim());
      form.hidden = true; done.hidden = false;
      h.focus();
    } catch {
      sendErr.textContent = navigator.onLine ? err.send : err.offline;
    } finally {
      button.removeAttribute('aria-disabled');
      button.textContent = label;
    }
  });
});
