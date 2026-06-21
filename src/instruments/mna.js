import S from '../state.js';
import { show } from '../dom.js';
import { resetFocus } from '../focus.js';
import { showResult } from '../result.js';
import { showIntro } from '../intro.js';

const INTRO = 'Screening auf Mangelernährung (Kurzform). Beantworte die 6 Fragen A–F anhand der letzten 3 Monate und des aktuellen BMI. Gesamtscore 0–14: ≤7 Mangelernährung, 8–11 Risiko, ≥12 normal. Bei auffälligem Ergebnis Ernährungsanamnese vertiefen.';

const MNA = [
  { letter: 'A', title: 'Nahrungsaufnahme letzte 3 Mon.', options: [{ n: 0, text: 'Starke Abnahme' }, { n: 1, text: 'Leichte Abnahme' }, { n: 2, text: 'Keine Abnahme' }] },
  { letter: 'B', title: 'Gewichtsverlust letzte 3 Mon.', options: [{ n: 0, text: '> 3 kg' }, { n: 1, text: 'Weiß nicht' }, { n: 2, text: '1–3 kg' }, { n: 3, text: 'Kein Verlust' }] },
  { letter: 'C', title: 'Mobilität', options: [{ n: 0, text: 'Bett / Stuhl' }, { n: 1, text: 'Steht auf, bleibt drinnen' }, { n: 2, text: 'Geht raus' }] },
  { letter: 'D', title: 'Akute Krankheit / Stress (3 Mon.)', options: [{ n: 0, text: 'Ja' }, { n: 2, text: 'Nein' }] },
  { letter: 'E', title: 'Neuropsychologische Probleme', options: [{ n: 0, text: 'Schwere Demenz / Depression' }, { n: 1, text: 'Leichte Demenz' }, { n: 2, text: 'Keine' }] },
  { letter: 'F', title: 'BMI (kg/m²)', options: [{ n: 0, text: '< 19' }, { n: 1, text: '19 bis < 21' }, { n: 2, text: '21 bis < 23' }, { n: 3, text: '≥ 23' }] }
];

export function startMna() {
  showIntro('MNA-SF', INTRO, run);
}

function run() {
  S.state = { type: 'mna', step: 0, answers: [] };
  document.getElementById('assessment-title').textContent = 'MNA-SF';
  renderStep();
  show('screen-assessment');
}

function renderStep() {
  const i = S.state.step;
  const q = MNA[i];
  document.getElementById('assessment-step').textContent = (i + 1) + '/' + MNA.length;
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
  document.getElementById('assessment-footer-r').textContent = S.state.answers.length + ' von ' + MNA.length;
  content.scrollTop = 0;
  resetFocus();
}

function pick(n) {
  S.state.answers.push(n);
  S.state.step++;
  if (S.state.step >= MNA.length) finish();
  else renderStep();
}

function finish() {
  const score = S.state.answers.reduce((a, b) => a + b, 0);
  let risk, hint;
  if (score >= 12) { risk = 'Normaler Ernährungsstatus'; hint = 'Keine Hinweise auf Mangelernährung. Standard-Monitoring, Wiederholung nach Plan.'; }
  else if (score >= 8) { risk = 'Risiko für Mangelernährung'; hint = 'Screening verdächtig — Ernährungsanamnese, Ess-/Trinkprotokoll, ggf. MNA-Vollversion.'; }
  else { risk = 'Mangelernährung'; hint = 'Deutliche Hinweise — ärztliche Rücksprache, Diätassistenz einbinden, Maßnahmenplan SIS TF2.'; }
  showResult({ title: 'MNA-SF', label: 'Gesamtscore (0–14)', score: String(score), risk, hint });
}
