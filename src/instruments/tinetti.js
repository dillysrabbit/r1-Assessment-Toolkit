import S from '../state.js';
import { show } from '../dom.js';
import { resetFocus } from '../focus.js';
import { showResult } from '../result.js';
import { showIntro } from '../intro.js';

const INTRO = 'Beurteilt Gleichgewicht (Teil 1) und Gang (Teil 2) durch direkte Beobachtung. Lasse die jeweilige Bewegung ausführen und vergib pro Aufgabe die beobachtete Stufe. Maximal 26 Punkte – je niedriger, desto höher das Sturzrisiko. Feste Schuhe und sichere Umgebung sicherstellen.';

const TINETTI = [
  { part: 'Gleichgewicht', title: 'Gleichgewicht im Sitzen', options: [{ n: 0, text: 'Unsicher' }, { n: 1, text: 'Sicher' }] },
  { part: 'Gleichgewicht', title: 'Aufstehen vom Stuhl', options: [{ n: 0, text: 'Nicht ohne Hilfe' }, { n: 1, text: 'Mit Armen' }, { n: 2, text: 'Ohne Arme' }] },
  { part: 'Gleichgewicht', title: 'Stehversuch (5 Sek.)', options: [{ n: 0, text: 'Unsicher' }, { n: 1, text: 'Sicher mit Hilfe' }, { n: 2, text: 'Sicher ohne Hilfe' }] },
  { part: 'Gleichgewicht', title: 'Stehsicherheit', options: [{ n: 0, text: 'Unsicher' }, { n: 1, text: 'Sicher mit Hilfe' }, { n: 2, text: 'Sicher ohne Hilfe' }] },
  { part: 'Gleichgewicht', title: 'Balance Augentest', options: [{ n: 0, text: 'Unsicher' }, { n: 1, text: 'Sicher' }] },
  { part: 'Gleichgewicht', title: 'Drehung 360° — Sicherheit', options: [{ n: 0, text: 'Unsicher' }, { n: 1, text: 'Sicher' }] },
  { part: 'Gleichgewicht', title: 'Drehung 360° — Kontinuität', options: [{ n: 0, text: 'Diskontinuierlich' }, { n: 1, text: 'Kontinuierlich' }] },
  { part: 'Gleichgewicht', title: 'Hinsetzen', options: [{ n: 0, text: 'Unsicher' }, { n: 1, text: 'Mit Armlehne' }, { n: 2, text: 'Sicher' }] },
  { part: 'Gleichgewicht', title: 'Brustbein-Stoßtest', options: [{ n: 0, text: 'Fällt' }, { n: 1, text: 'Schwankt' }, { n: 2, text: 'Stabil' }] },
  { part: 'Gang', title: 'Schrittauslösung', options: [{ n: 0, text: 'Zögern' }, { n: 1, text: 'Keine Zögerung' }] },
  { part: 'Gang', title: 'Schrittlänge rechts', options: [{ n: 0, text: 'Überholt nicht' }, { n: 1, text: 'Überholt' }] },
  { part: 'Gang', title: 'Schritthöhe rechts', options: [{ n: 0, text: 'Nicht vom Boden' }, { n: 1, text: 'Vollständig angehoben' }] },
  { part: 'Gang', title: 'Schrittlänge links', options: [{ n: 0, text: 'Überholt nicht' }, { n: 1, text: 'Überholt' }] },
  { part: 'Gang', title: 'Schritthöhe links', options: [{ n: 0, text: 'Nicht vom Boden' }, { n: 1, text: 'Vollständig angehoben' }] },
  { part: 'Gang', title: 'Schrittsymmetrie', options: [{ n: 0, text: 'Ungleich' }, { n: 1, text: 'Gleich' }] },
  { part: 'Gang', title: 'Schrittkontinuität', options: [{ n: 0, text: 'Nicht flüssig' }, { n: 1, text: 'Flüssig' }] },
  { part: 'Gang', title: 'Wegabweichung', options: [{ n: 0, text: 'Deutlich' }, { n: 1, text: 'Leicht' }, { n: 2, text: 'Geradeaus' }] },
  { part: 'Gang', title: 'Rumpfstabilität', options: [{ n: 0, text: 'Schwanken' }, { n: 1, text: 'Mit Hilfe' }, { n: 2, text: 'Ohne Hilfe' }] },
  { part: 'Gang', title: 'Schrittbreite', options: [{ n: 0, text: 'Breit (>15 cm)' }, { n: 1, text: 'Eng' }] }
];

export function startTinetti() {
  showIntro('Tinetti-Test (POMA)', INTRO, run);
}

function run() {
  S.state = { type: 'tinetti', step: 0, answers: [] };
  document.getElementById('assessment-title').textContent = 'Tinetti';
  renderStep();
  show('screen-assessment');
}

function renderStep() {
  const i = S.state.step;
  const q = TINETTI[i];
  document.getElementById('assessment-step').textContent = (i + 1) + '/' + TINETTI.length;
  const content = document.getElementById('assessment-content');
  content.innerHTML = '';

  const label = document.createElement('div');
  label.className = 'q-label';
  label.textContent = q.part === 'Gleichgewicht' ? 'Teil 1 · Gleichgewicht' : 'Teil 2 · Gang';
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
  document.getElementById('assessment-footer-r').textContent = S.state.answers.length + ' von ' + TINETTI.length;
  content.scrollTop = 0;
  resetFocus();
}

function pick(n) {
  S.state.answers.push(n);
  S.state.step++;
  if (S.state.step >= TINETTI.length) finish();
  else renderStep();
}

function finish() {
  const score = S.state.answers.reduce((a, b) => a + b, 0);
  const sumGG = S.state.answers.slice(0, 9).reduce((a, b) => a + b, 0);
  const sumGang = S.state.answers.slice(9, 19).reduce((a, b) => a + b, 0);
  let risk, hint;
  if (score >= 24) { risk = 'Kein/geringes Sturzrisiko'; hint = 'GG ' + sumGG + ' · Gang ' + sumGang + '. Standardprophylaxe, Bewegung fördern, jährliche Wiederholung.'; }
  else if (score >= 19) { risk = 'Moderates Sturzrisiko'; hint = 'GG ' + sumGG + ' · Gang ' + sumGang + '. Sturzprophylaxe-Maßnahmen planen, Hilfsmittel und Umgebung prüfen.'; }
  else { risk = 'Hohes Sturzrisiko (5-fach)'; hint = 'GG ' + sumGG + ' · Gang ' + sumGang + '. Engmaschige Begleitung, Transferschulung, Sturzereignisse dokumentieren.'; }
  showResult({ title: 'Tinetti', label: 'Gesamtscore (0–26)', score: String(score), risk, hint });
}
