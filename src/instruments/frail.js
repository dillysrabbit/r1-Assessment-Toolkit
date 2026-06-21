import S from '../state.js';
import { show } from '../dom.js';
import { resetFocus } from '../focus.js';
import { showResult } from '../result.js';
import { showIntro } from '../intro.js';

const INTRO = 'Screening auf Gebrechlichkeit (Frailty) in 5 Bereichen: F-R-A-I-L. Beantworte jede Frage mit Ja/Nein. Gesamtscore 0 = robust, 1–2 = pre-frail, ≥3 = frail. Auffällige Ergebnisse geriatrisch weiter abklären.';

const FRAIL = [
  { letter: 'F', title: 'Fatigue · Erschöpfung', desc: 'Überwiegend erschöpft in den letzten 4 Wochen?', options: [{ n: 0, text: 'Nein' }, { n: 1, text: 'Ja, überwiegend' }] },
  { letter: 'R', title: 'Resistance · Widerstand', desc: '1 Stockwerk ohne Pause steigen möglich?', options: [{ n: 0, text: 'Ja, ohne Schwierigkeit' }, { n: 1, text: 'Nein, nur mit Pause' }] },
  { letter: 'A', title: 'Ambulation · Gehfähigkeit', desc: '1 Häuserblock ohne Hilfe gehen möglich?', options: [{ n: 0, text: 'Ja, ohne Schwierigkeit' }, { n: 1, text: 'Nein, nur mit Hilfe' }] },
  { letter: 'I', title: 'Illnesses · Erkrankungen', desc: 'HTN, DM, Ca, COPD, MI, HI, AP, Asthma, Arthritis, Apoplex, Niere', options: [{ n: 0, text: '0–4 Erkrankungen' }, { n: 1, text: '≥5 Erkrankungen' }] },
  { letter: 'L', title: 'Loss of Weight · Gewicht', desc: 'Gewichtsverlust >5 % in den letzten 6 Monaten?', options: [{ n: 0, text: 'Nein' }, { n: 1, text: 'Ja, >5 %' }] }
];

export function startFrail() {
  showIntro('FRAIL Scale', INTRO, run);
}

function run() {
  S.state = { type: 'frail', step: 0, answers: [] };
  document.getElementById('assessment-title').textContent = 'FRAIL';
  renderStep();
  show('screen-assessment');
}

function renderStep() {
  const i = S.state.step;
  const q = FRAIL[i];
  document.getElementById('assessment-step').textContent = (i + 1) + '/' + FRAIL.length;
  const content = document.getElementById('assessment-content');
  content.innerHTML = '';

  const label = document.createElement('div');
  label.className = 'q-label';
  label.textContent = 'Frage ' + q.letter;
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
    txt.textContent = o.text;
    el.appendChild(num);
    el.appendChild(txt);
    el.onclick = () => pick(o.n);
    content.appendChild(el);
  });

  const sum = S.state.answers.reduce((a, b) => a + b, 0);
  document.getElementById('assessment-footer-l').textContent = 'Teilscore ' + sum;
  document.getElementById('assessment-footer-r').textContent = S.state.answers.length + ' von ' + FRAIL.length;
  content.scrollTop = 0;
  resetFocus();
}

function pick(n) {
  S.state.answers.push(n);
  S.state.step++;
  if (S.state.step >= FRAIL.length) finish();
  else renderStep();
}

function finish() {
  const score = S.state.answers.reduce((a, b) => a + b, 0);
  let risk, hint;
  if (score === 0) { risk = 'Robust'; hint = 'Kein Hinweis auf Frailty. Ressourcen erhalten, Aktivierung, nächstes Screening nach Plan.'; }
  else if (score <= 2) { risk = 'Pre-Frail'; hint = 'Beginnende Gebrechlichkeit — Bewegung, Ernährung und Medikation prüfen, engmaschiger beobachten.'; }
  else { risk = 'Frail (gebrechlich)'; hint = 'Ausgeprägte Frailty — umfassende geriatrische Abklärung, Sturz- und Ernährungsmanagement eskalieren.'; }
  showResult({ title: 'FRAIL', label: 'Gesamtscore (0–5)', score: String(score), risk, hint });
}
