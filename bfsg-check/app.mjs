import { evaluateBfsg, LEGAL_DISCLAIMER, OFFICIAL_SOURCES, stepsFor } from './bfsg-logic.mjs';
import { IMPRINT_URL, PRIVACY_URL, PRODUCT_URL } from './config.mjs';

const state = {
  stepIndex: 0,
  answers: {},
  showResult: false,
};

const appEl = document.getElementById('app'), verdictEl = document.getElementById('verdict');

/** "§ 17" and "2 Mio. €" stay on one line. */
const glue = (s) => s.replace(/(§|Mio\.|\d) (?=[\d€]|Mio)/g, '$1\u00a0');

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === false || v === null) continue;
    if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, String(v));
  }
  for (const c of children) {
    if (c === null || c === undefined || c === false) continue;
    node.append(typeof c === 'string' ? document.createTextNode(glue(c)) : c);
  }
  return node;
}

function renderStep() {
  const steps = stepsFor(state.answers), step = steps[state.stepIndex], selected = state.answers[step.id];
  const error = el('p', { class: 'error', id: 'error', role: 'alert' });
  const form = el('form', { class: 'col enter', novalidate: '' },
    el('p', { class: 'count' }, `Frage ${state.stepIndex + 1}`),
    el('div', { class: 'bar', 'aria-hidden': 'true' }, el('i', { style: `width:${Math.round((100 * (state.stepIndex + 1)) / (steps.length + 1))}%` })),
    el('fieldset', { 'aria-describedby': 'sub error' },
      el('legend', {}, el('h2', { class: 'q', tabindex: '-1' }, step.title)),
      el('p', { id: 'sub', class: 'sub' }, step.subtitle),
      ...step.options.map((o) => el('label', { class: 'opt' },
        el('input', { type: 'radio', name: step.id, value: o.value, checked: selected === o.value ? '' : undefined }),
        el('span', {}, el('b', {}, o.label), el('small', {}, o.hint))
      ))
    ),
    error,
    el('div', { class: 'nav' },
      state.stepIndex > 0 && el('button', { type: 'button', class: 'btn', onclick: () => { state.stepIndex -= 1; render(); } }, 'Zurück'),
      el('button', { type: 'submit', class: 'btn next' }, 'Weiter')
    ),
    el('p', { class: 'fine' }, 'Erste Orientierung, keine Rechtsberatung.')
  );
  form.addEventListener('change', () => { error.textContent = ''; });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = new FormData(form).get(step.id);
    if (!value) { error.textContent = 'Bitte wählen Sie eine Antwort aus.'; form.querySelector('input').focus(); return; }
    state.answers[step.id] = value;
    if (state.stepIndex < stepsFor(state.answers).length - 1) state.stepIndex += 1; else state.showResult = true;
    render();
  });
  return form;
}

function renderResult() {
  // Answers to questions that were skipped later on must not count
  const asked = new Set(stepsFor(state.answers).map((x) => x.id));
  const res = evaluateBfsg(Object.fromEntries(Object.entries(state.answers).filter(([k]) => asked.has(k))));
  const main = res.nextSteps.slice(0, 3), rest = res.nextSteps.slice(3);
  const more = (title, items) => el('details', { class: 'more' }, el('summary', {}, title), el('ul', {}, ...items));

  verdictEl.replaceChildren(el('div', { class: `enter ${res.look}` },
    el('h2', { class: 'answer', tabindex: '-1' }, res.answer),
    el('p', { class: 'why' }, res.short),
    res.look !== 'no' && el('p', { class: 'since' }, 'Das BFSG gilt seit dem 28. Juni 2025.')
  ));
  return el('div', { class: 'col enter' },
    el('h3', {}, res.look === 'no' ? 'Trotzdem sinnvoll' : 'Das steht jetzt an'),
    el('ol', { class: 'todo' }, ...main.map((x) => el('li', {}, el('b', {}, x.title), el('p', {}, x.detail)))),
    more('Warum dieses Ergebnis?', res.reasons.map((x) => el('li', {}, x))),
    rest.length > 0 && more('Weitere Hinweise', rest.map((x) => el('li', {}, el('b', {}, x.title), el('span', {}, x.detail)))),
    more('Gesetzestext und offizielle Quellen', OFFICIAL_SOURCES.map((x) => el('li', {}, el('a', { href: x.url, target: '_blank', rel: 'noopener noreferrer' }, x.title), el('span', {}, x.org)))),
    el('div', { class: 'nav tools' },
      el('button', { type: 'button', class: 'btn', onclick: () => window.print() }, 'Als PDF speichern'),
      el('button', { type: 'button', class: 'btn', onclick: () => { state.showResult = false; render(); } }, 'Antworten ändern'),
      el('button', { type: 'button', class: 'btn', onclick: () => { state.showResult = false; state.stepIndex = 0; state.answers = {}; render(); } }, 'Neu starten')
    ),
    el('p', { class: 'fine' }, LEGAL_DISCLAIMER),
    el('section', { class: 'ad', 'aria-labelledby': 'ad' },
      el('div', { class: 'ad-text' },
        el('h3', { id: 'ad' }, res.cta.title),
        el('p', {}, res.cta.body),
        PRODUCT_URL ? el('a', { class: 'btn', href: PRODUCT_URL }, 'In Chrome ansehen') : el('p', { class: 'soon' }, 'Bald im Chrome Web Store')
      ),
      el('figure', {}, el('img', { src: 'beispielbericht.webp', width: 1100, height: 902, alt: 'Beispielbericht: Punktzahl steigt von 61 auf 92, drei Barrieren behoben' }))
    )
  );
}

/** Focus follows the content, so keyboard and screen reader users continue at the new heading instead of at the top of the page. */
function render(first = false) {
  state.stepIndex = Math.min(state.stepIndex, stepsFor(state.answers).length - 1);
  verdictEl.replaceChildren();
  appEl.replaceChildren(state.showResult ? renderResult() : renderStep());
  document.body.className = state.showResult ? 'done' : state.stepIndex > 0 ? 'running' : '';
  if (first) return;
  document.querySelector('.answer, .q').focus({ preventScroll: true });
  scrollTo(0, 0);
}

// On paper nothing can be opened with a click
let closed = [];
addEventListener('beforeprint', () => { closed = [...document.querySelectorAll('details:not([open])')]; for (const d of closed) d.open = true; });
addEventListener('afterprint', () => { for (const d of closed) d.open = false; });

const legal = document.getElementById('legal');
for (const [url, name] of [[IMPRINT_URL, 'Impressum'], [PRIVACY_URL, 'Datenschutz']]) if (url) legal.append(el('a', { href: url }, name));

render(true);
