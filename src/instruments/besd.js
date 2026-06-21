import S from '../state.js';
import { show } from '../dom.js';
import { resetFocus } from '../focus.js';
import { showResult } from '../result.js';
import { showIntro } from '../intro.js';

const INTRO = 'Fremdeinschätzung von Schmerz bei Demenz oder eingeschränkter Kommunikation. Beobachte die 5 Kategorien während Bewegung/Belastung und vergib je 0–2 Punkte. Summe 0–10 – höhere Werte sprechen für Schmerz. Werte sind nicht direkt mit der NRS vergleichbar.';

const BESD = [
  { title: 'Atmung', options: [{ n: 0, text: 'Normal' }, { n: 1, text: 'Gelegentlich erschwert' }, { n: 2, text: 'Laut / angestrengt' }] },
  { title: 'Negative Lautäußerung', options: [{ n: 0, text: 'Keine' }, { n: 1, text: 'Gelegentlich stöhnen' }, { n: 2, text: 'Wiederholt rufen / schreien' }] },
  { title: 'Gesichtsausdruck', options: [{ n: 0, text: 'Lächelnd / neutral' }, { n: 1, text: 'Traurig / ängstlich' }, { n: 2, text: 'Grimassieren' }] },
  { title: 'Körpersprache', options: [{ n: 0, text: 'Entspannt' }, { n: 1, text: 'Angespannt / nesteln' }, { n: 2, text: 'Starr / Abwehr / ziehen' }] },
  { title: 'Trost', options: [{ n: 0, text: 'Trösten nicht nötig' }, { n: 1, text: 'Ablenken möglich' }, { n: 2, text: 'Nicht tröstbar' }] }
];

export function startBesd() {
  showIntro('BESD', INTRO, run);
}

function run() {
  S.state = { type: 'besd', step: 0, answers: [] };
  document.getElementById('assessment-title').textContent = 'BESD';
  renderStep();
  show('screen-assessment');
}

function renderStep() {
  const i = S.state.step;
  const q = BESD[i];
  document.getElementById('assessment-step').textContent = (i + 1) + '/' + BESD.length;
  const content = document.getElementById('assessment-content');
  content.innerHTML = '';

  const label = document.createElement('div');
  label.className = 'q-label';
  label.textContent = 'Beobachtung ' + (i + 1);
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
  document.getElementById('assessment-footer-r').textContent = S.state.answers.length + ' von ' + BESD.length;
  content.scrollTop = 0;
  resetFocus();
}

function pick(n) {
  S.state.answers.push(n);
  S.state.step++;
  if (S.state.step >= BESD.length) finish();
  else renderStep();
}

function finish() {
  const score = S.state.answers.reduce((a, b) => a + b, 0);
  let risk, hint;
  if (score <= 1) { risk = 'Kein Schmerzverhalten'; hint = 'Keine Hinweise auf Schmerz. Beobachtung nach Plan.'; }
  else if (score <= 4) { risk = 'Leichtes Schmerzverhalten'; hint = 'Hinweise auf möglichen Schmerz — Analgesie prüfen, engmaschig beobachten.'; }
  else if (score <= 7) { risk = 'Deutliches Schmerzverhalten'; hint = 'Wahrscheinlich Schmerz — Analgesie-Schema anpassen, Arzt informieren.'; }
  else { risk = 'Starkes Schmerzverhalten'; hint = 'Schwerer Schmerz wahrscheinlich — Analgesie eskalieren, ärztliche Rücksprache sofort.'; }
  showResult({ title: 'BESD', label: 'Gesamtscore (0–10)', score: String(score), risk, hint });
}
