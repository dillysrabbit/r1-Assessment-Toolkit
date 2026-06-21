import S from '../state.js';
import { show } from '../dom.js';
import { resetFocus } from '../focus.js';
import { showResult } from '../result.js';
import { showIntro } from '../intro.js';

const INTRO = 'Risikoeinschätzung für Dekubitus. Bewerte alle 6 Kriterien anhand des aktuellen Zustands und wähle je Kriterium die zutreffende Stufe. Niedrige Gesamtpunktzahl (6–23) bedeutet höheres Risiko. Bei Risikopatienten regelmäßig und bei Zustandsänderung wiederholen.';

const BRADEN = [
  { title: 'Sensorisches Empfindungsvermögen', options: [
    { n: 1, text: 'Fehlt vollständig' }, { n: 2, text: 'Stark eingeschränkt' },
    { n: 3, text: 'Leicht eingeschränkt' }, { n: 4, text: 'Vorhanden' }
  ]},
  { title: 'Feuchtigkeit', options: [
    { n: 1, text: 'Ständig feucht' }, { n: 2, text: 'Oft feucht' },
    { n: 3, text: 'Gelegentlich feucht' }, { n: 4, text: 'Selten feucht' }
  ]},
  { title: 'Aktivität', options: [
    { n: 1, text: 'Bettlägerig' }, { n: 2, text: 'Sitzt auf' },
    { n: 3, text: 'Geht gelegentlich' }, { n: 4, text: 'Geht regelmäßig' }
  ]},
  { title: 'Mobilität', options: [
    { n: 1, text: 'Vollständig immobil' }, { n: 2, text: 'Stark eingeschränkt' },
    { n: 3, text: 'Leicht eingeschränkt' }, { n: 4, text: 'Keine Einschränkungen' }
  ]},
  { title: 'Ernährung', options: [
    { n: 1, text: 'Sehr schlecht' }, { n: 2, text: 'Wahrscheinlich unzureichend' },
    { n: 3, text: 'Ausreichend' }, { n: 4, text: 'Gut' }
  ]},
  { title: 'Reibung / Scherkräfte', options: [
    { n: 1, text: 'Problem' }, { n: 2, text: 'Potenzielles Problem' },
    { n: 3, text: 'Kein Problem' }
  ]}
];

export function startBraden() {
  showIntro('Braden-Skala', INTRO, run);
}

function run() {
  S.state = { type: 'braden', step: 0, answers: [] };
  document.getElementById('assessment-title').textContent = 'Braden';
  renderStep();
  show('screen-assessment');
}

function renderStep() {
  const i = S.state.step;
  const q = BRADEN[i];
  document.getElementById('assessment-step').textContent = (i + 1) + '/' + BRADEN.length;
  const content = document.getElementById('assessment-content');
  content.innerHTML = '';

  const label = document.createElement('div');
  label.className = 'q-label';
  label.textContent = 'Kriterium ' + (i + 1);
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
  document.getElementById('assessment-footer-r').textContent = S.state.answers.length + ' von ' + BRADEN.length;
  content.scrollTop = 0;
  resetFocus();
}

function pick(n) {
  S.state.answers.push(n);
  S.state.step++;
  if (S.state.step >= BRADEN.length) finish();
  else renderStep();
}

function finish() {
  const score = S.state.answers.reduce((a, b) => a + b, 0);
  let risk, hint;
  if (score <= 9) { risk = 'Sehr hohes Risiko'; hint = 'Sofortige Intervention, Spezialbett, 2-stündliche Lagerung, Ernährungsberatung.'; }
  else if (score <= 12) { risk = 'Hohes Risiko'; hint = 'Druckentlastung intensivieren, Hautinspektion 2×/Schicht, Ernährung optimieren.'; }
  else if (score <= 14) { risk = 'Mittleres Risiko'; hint = 'Standardprophylaxe, regelmäßige Lagerung, Hautzustand beobachten.'; }
  else { risk = 'Geringes Risiko'; hint = 'Standardpflege, Mobilisation fördern, Wiederholung nach Plan.'; }
  showResult({ title: 'Braden', label: 'Gesamtscore (6–23)', score: String(score), risk, hint });
}
