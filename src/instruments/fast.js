import S from '../state.js';
import { show } from '../dom.js';
import { resetFocus } from '../focus.js';
import { showResult } from '../result.js';
import { showIntro } from '../intro.js';

const INTRO = 'Schnelltest bei Schlaganfall-Verdacht. Prüfe Gesicht (lächeln lassen), Arme (beide heben lassen) und Sprache (Satz nachsprechen lassen). Schon EIN auffälliger Punkt ist ein Notfall: sofort 112 rufen und Uhrzeit des Symptombeginns notieren. Time is Brain.';

const FAST = [
  { letter: 'F', title: 'Face · Gesicht', desc: 'Person bitten zu lächeln.', options: [{ n: 0, head: 'Symmetrisch', hint: 'Beide Mundwinkel gleich' }, { n: 1, head: 'Mundwinkel hängt', hint: 'Einseitig herabhängend' }] },
  { letter: 'A', title: 'Arms · Arme', desc: 'Person bitten, beide Arme zu heben.', options: [{ n: 0, head: 'Beide gleich', hint: 'Kein Absinken' }, { n: 1, head: 'Arm sinkt ab', hint: 'Oder nicht hebbar' }] },
  { letter: 'S', title: 'Speech · Sprache', desc: 'Person bitten, einen einfachen Satz nachzusprechen.', options: [{ n: 0, head: 'Klar verständlich', hint: 'Normal artikuliert' }, { n: 1, head: 'Verwaschen', hint: 'Oder unverständlich' }] }
];

export function startFast() {
  showIntro('FAST-Test', INTRO, run);
}

function run() {
  S.state = { type: 'fast', step: 0, answers: [] };
  document.getElementById('assessment-title').textContent = 'FAST';
  renderStep();
  show('screen-assessment');
}

function renderStep() {
  const i = S.state.step;
  const q = FAST[i];
  document.getElementById('assessment-step').textContent = (i + 1) + '/' + FAST.length;
  const content = document.getElementById('assessment-content');
  content.innerHTML = '';

  const label = document.createElement('div');
  label.className = 'q-label';
  label.textContent = 'Check ' + q.letter;
  content.appendChild(label);

  const title = document.createElement('div');
  title.className = 'q-title';
  title.textContent = q.title;
  content.appendChild(title);

  const desc = document.createElement('div');
  desc.className = 'q-desc';
  desc.textContent = q.desc;
  content.appendChild(desc);

  q.options.forEach(o => {
    const el = document.createElement('div');
    el.className = 'option';
    el.setAttribute('data-focus', '');
    const num = document.createElement('div');
    num.className = 'option-num';
    num.textContent = o.n;
    const txt = document.createElement('div');
    txt.className = 'option-text';
    const head = document.createElement('div');
    head.className = 'opt-head';
    head.textContent = o.head;
    const sub = document.createElement('div');
    sub.className = 'opt-hint';
    sub.textContent = o.hint;
    txt.appendChild(head);
    txt.appendChild(sub);
    el.appendChild(num);
    el.appendChild(txt);
    el.onclick = () => pick(o.n);
    content.appendChild(el);
  });

  const pos = S.state.answers.filter(a => a === 1).length;
  document.getElementById('assessment-footer-l').textContent = pos > 0 ? 'Auffällig ' + pos : 'Unauffällig';
  document.getElementById('assessment-footer-r').textContent = S.state.answers.length + ' von ' + FAST.length;
  content.scrollTop = 0;
  resetFocus();
}

function pick(n) {
  S.state.answers.push(n);
  S.state.step++;
  if (S.state.step >= FAST.length) finish();
  else renderStep();
}

function finish() {
  const positives = S.state.answers.filter(a => a === 1).length;
  if (positives > 0) {
    showResult({
      title: 'FAST',
      label: 'NOTFALL',
      score: '',
      risk: 'Schlaganfall-Verdacht · 112 SOFORT',
      hint: 'Time is Brain. ' + positives + '/3 Checks auffällig. Notruf 112, Uhrzeit notieren, Vitalzeichen, Hausarzt und Angehörige informieren.'
    });
  } else {
    showResult({
      title: 'FAST',
      label: 'Screening',
      score: '',
      risk: 'Keine Auffälligkeit',
      hint: 'Alle 3 Checks unauffällig. Weitere Beobachtung nach Plan, bei neuen Symptomen erneut screenen.'
    });
  }
}
