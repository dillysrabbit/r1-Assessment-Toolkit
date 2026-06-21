import S from '../state.js';
import { show } from '../dom.js';
import { resetFocus } from '../focus.js';
import { showResult } from '../result.js';
import { showIntro } from '../intro.js';

const INTRO = 'Erfasst die Selbständigkeit in 10 Aktivitäten des täglichen Lebens. Bewerte den tatsächlichen Ist-Zustand – also was die Person aktuell selbst tut, nicht was sie könnte. Gesamtscore 0–100: höhere Werte bedeuten mehr Selbständigkeit.';

const BARTHEL = [
  { title: 'Essen / Trinken', options: [{ n: 0, text: 'Nicht möglich' }, { n: 5, text: 'Mit Hilfe (anreichen, zerkl.)' }, { n: 10, text: 'Selbständig, auch zerkleinern' }] },
  { title: 'Umsetzen (Bett ↔ Rollstuhl)', options: [{ n: 0, text: 'Nicht möglich' }, { n: 5, text: 'Erhebliche Hilfe (Lifter / 2 P.)' }, { n: 10, text: 'Geringe Hilfe (verbal, Sichern)' }, { n: 15, text: 'Selbständig' }] },
  { title: 'Körperpflege', options: [{ n: 0, text: 'Nicht möglich' }, { n: 5, text: 'Selbständig' }] },
  { title: 'Toilettenbenutzung', options: [{ n: 0, text: 'Nicht möglich' }, { n: 5, text: 'Mit Hilfe' }, { n: 10, text: 'Selbständig (inkl. Reinigung)' }] },
  { title: 'Baden / Duschen', options: [{ n: 0, text: 'Nicht möglich' }, { n: 5, text: 'Selbständig' }] },
  { title: 'Gehen (50 m, ebener Grund)', options: [{ n: 0, text: 'Nicht möglich' }, { n: 5, text: 'Selbständig mit Rollstuhl' }, { n: 10, text: 'Mit Hilfe einer Person' }, { n: 15, text: 'Selbständig (Hilfsmittel ok)' }] },
  { title: 'Treppen steigen', options: [{ n: 0, text: 'Nicht möglich' }, { n: 5, text: 'Mit Hilfe (verbal / physisch)' }, { n: 10, text: 'Selbständig (Geländer ok)' }] },
  { title: 'An- / Auskleiden', options: [{ n: 0, text: 'Nicht möglich' }, { n: 5, text: 'Mit Hilfe (≥ Hälfte selbst)' }, { n: 10, text: 'Selbständig (Knöpfe, Schuhe)' }] },
  { title: 'Stuhlkontrolle', options: [{ n: 0, text: 'Inkontinent' }, { n: 5, text: 'Gelegentlich (≤1×/Woche)' }, { n: 10, text: 'Kontinent' }] },
  { title: 'Urinkontrolle', options: [{ n: 0, text: 'Inkontinent' }, { n: 5, text: 'Gelegentlich (≤1×/Tag)' }, { n: 10, text: 'Kontinent (auch Selbstkath.)' }] }
];

export function startBarthel() {
  showIntro('Barthel-Index', INTRO, run);
}

function run() {
  S.state = { type: 'barthel', step: 0, answers: [] };
  document.getElementById('assessment-title').textContent = 'Barthel';
  renderStep();
  show('screen-assessment');
}

function renderStep() {
  const i = S.state.step;
  const q = BARTHEL[i];
  document.getElementById('assessment-step').textContent = (i + 1) + '/' + BARTHEL.length;
  const content = document.getElementById('assessment-content');
  content.innerHTML = '';

  const label = document.createElement('div');
  label.className = 'q-label';
  label.textContent = 'ADL ' + (i + 1) + ' · Ist-Zustand';
  content.appendChild(label);

  const title = document.createElement('div');
  title.className = 'q-title';
  title.textContent = q.title;
  content.appendChild(title);

  q.options.forEach(o => {
    const el = document.createElement('div');
    el.className = 'option';
    el.setAttribute('data-focus', '');
    const num = document.createElement('div');
    num.className = 'option-num';
    num.textContent = o.n;
    const txt = document.createElement('div');
    txt.className = 'option-text';
    txt.textContent = o.text;
    el.appendChild(num);
    el.appendChild(txt);
    el.onclick = () => pick(o.n);
    content.appendChild(el);
  });

  const sum = S.state.answers.reduce((a, b) => a + b, 0);
  document.getElementById('assessment-footer-l').textContent = 'Teilscore ' + sum;
  document.getElementById('assessment-footer-r').textContent = S.state.answers.length + ' von ' + BARTHEL.length;
  content.scrollTop = 0;
  resetFocus();
}

function pick(n) {
  S.state.answers.push(n);
  S.state.step++;
  if (S.state.step >= BARTHEL.length) finish();
  else renderStep();
}

function finish() {
  const score = S.state.answers.reduce((a, b) => a + b, 0);
  let risk, hint;
  if (score >= 85) { risk = 'Selbständig / punktuell hilfsbedürftig'; hint = 'Weitgehend eigenständig. Ressourcen erhalten, Aktivierung anbieten, Erhebung 1×/Quartal.'; }
  else if (score >= 35) { risk = 'Hilfsbedürftig'; hint = 'Regelmäßige Unterstützung nötig — Maßnahmenplan SIS TF2, Hilfsmittel prüfen.'; }
  else { risk = 'Weitgehend pflegeabhängig'; hint = 'Umfassende Pflege nötig. Kontraktur- und Dekubitusprophylaxe, Transfertechnik, Angehörige einbeziehen.'; }
  showResult({ title: 'Barthel', label: 'Gesamtscore (0–100)', score: String(score), risk, hint });
}
