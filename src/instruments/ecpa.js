import S from '../state.js';
import { show } from '../dom.js';
import { resetFocus } from '../focus.js';
import { showResult } from '../result.js';
import { showIntro } from '../intro.js';

const INTRO = 'Verhaltensbasierte Schmerzerfassung bei schwerer Demenz. Beurteile 4 Items vor der Pflege (Dim A · Ruhe) und 4 Items während der Pflege (Dim B). Je Item 0–4 Punkte, Summe 0–32. Beobachtung im konkreten Pflegekontext durchführen.';

const ECPA = [
  { dim: 'A', dimLabel: 'Ruhe', title: 'Gesichtsausdruck', options: [{ n: 0, text: 'Entspannt' }, { n: 1, text: 'Besorgt' }, { n: 2, text: 'Grimassieren' }, { n: 3, text: 'Verkrampft' }, { n: 4, text: 'Erstarrt' }] },
  { dim: 'A', dimLabel: 'Ruhe', title: 'Spontane Ruhehaltung', options: [{ n: 0, text: 'Keine Schutzhaltung' }, { n: 1, text: 'Vermeidet bestimmte Haltung' }, { n: 2, text: 'Schutzhaltung' }, { n: 3, text: 'Sucht erfolglos Schonhaltung' }, { n: 4, text: 'Erstarrt' }] },
  { dim: 'A', dimLabel: 'Ruhe', title: 'Bewegungen', options: [{ n: 0, text: 'Wie gewohnt' }, { n: 1, text: 'Mehr Bewegung (Unruhe)' }, { n: 2, text: 'Verlangsamt' }, { n: 3, text: 'Immobil' }, { n: 4, text: 'Rigide' }] },
  { dim: 'A', dimLabel: 'Ruhe', title: 'Beziehung zu anderen', options: [{ n: 0, text: 'Normal' }, { n: 1, text: 'Erlangbar' }, { n: 2, text: 'Schwer erlangbar' }, { n: 3, text: 'Abwehr' }, { n: 4, text: 'Kontaktunfähig' }] },
  { dim: 'B', dimLabel: 'Pflege', title: 'Ängstliche Erwartung', options: [{ n: 0, text: 'Keine' }, { n: 1, text: 'Wachsamkeit' }, { n: 2, text: 'Unruhe' }, { n: 3, text: 'Aggressivität' }, { n: 4, text: 'Schreien' }] },
  { dim: 'B', dimLabel: 'Pflege', title: 'Reaktion Mobilisation', options: [{ n: 0, text: 'Wie gewohnt' }, { n: 1, text: 'Unbehagen' }, { n: 2, text: 'Bremst' }, { n: 3, text: 'Schmerzäußerung' }, { n: 4, text: 'Aktive Abwehr' }] },
  { dim: 'B', dimLabel: 'Pflege', title: 'Reaktion Körperpflege', options: [{ n: 0, text: 'Keine' }, { n: 1, text: 'Leicht bei Handgriffen' }, { n: 2, text: 'Stöhnen / Grimasse' }, { n: 3, text: 'Bei jeder Berührung' }, { n: 4, text: 'Pflege unmöglich' }] },
  { dim: 'B', dimLabel: 'Pflege', title: 'Verbale Äußerungen', options: [{ n: 0, text: 'Keine' }, { n: 1, text: 'Jammern (nicht bei Pflege)' }, { n: 2, text: 'Stöhnen bei Pflege' }, { n: 3, text: 'Schreien bei Pflege' }, { n: 4, text: 'Dauerhaft' }] }
];

export function startEcpa() {
  showIntro('ECPA', INTRO, run);
}

function run() {
  S.state = { type: 'ecpa', step: 0, answers: [] };
  document.getElementById('assessment-title').textContent = 'ECPA';
  renderStep();
  show('screen-assessment');
}

function renderStep() {
  const i = S.state.step;
  const q = ECPA[i];
  document.getElementById('assessment-step').textContent = (i + 1) + '/' + ECPA.length;
  const content = document.getElementById('assessment-content');
  content.innerHTML = '';

  const label = document.createElement('div');
  label.className = 'q-label';
  label.textContent = 'Dim ' + q.dim + ' · ' + q.dimLabel;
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
  document.getElementById('assessment-footer-r').textContent = S.state.answers.length + ' von ' + ECPA.length;
  content.scrollTop = 0;
  resetFocus();
}

function pick(n) {
  S.state.answers.push(n);
  S.state.step++;
  if (S.state.step >= ECPA.length) finish();
  else renderStep();
}

function finish() {
  const score = S.state.answers.reduce((a, b) => a + b, 0);
  const sumA = S.state.answers.slice(0, 4).reduce((a, b) => a + b, 0);
  const sumB = S.state.answers.slice(4, 8).reduce((a, b) => a + b, 0);
  let risk, hint;
  if (score <= 6) { risk = 'Kein relevantes Schmerzverhalten'; hint = 'Dim A ' + sumA + ' · Dim B ' + sumB + '. Keine Hinweise auf relevanten Schmerz. Beobachtung nach Plan.'; }
  else if (score <= 13) { risk = 'Wahrscheinlich Schmerz'; hint = 'Dim A ' + sumA + ' · Dim B ' + sumB + '. Schmerzhinweise — Analgesie-Schema prüfen, engmaschig beobachten.'; }
  else { risk = 'Intervention nötig'; hint = 'Dim A ' + sumA + ' · Dim B ' + sumB + '. Starkes Schmerzverhalten — Analgesie eskalieren, ärztliche Rücksprache.'; }
  showResult({ title: 'ECPA', label: 'Gesamtscore (0–32)', score: String(score), risk, hint });
}
