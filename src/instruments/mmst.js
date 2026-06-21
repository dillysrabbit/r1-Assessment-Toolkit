import S from '../state.js';
import { show } from '../dom.js';
import { resetFocus } from '../focus.js';
import { showResult } from '../result.js';
import { showIntro } from '../intro.js';

const INTRO = 'Orientierender Test kognitiver Funktionen (Mini-Mental-Status). Stelle die 11 Aufgaben in ruhiger Umgebung und vergib die erreichten Punkte. Maximal 30 – niedrigere Werte sprechen für stärkere Beeinträchtigung. Seh- und Hörhilfen bereitstellen; das Ergebnis ersetzt keine ärztliche Diagnose.';

const MMST = [
  { title: 'Zeitliche Orientierung', desc: 'Jahr, Jahreszeit, Monat, Tag, Wochentag', max: 5 },
  { title: 'Örtliche Orientierung', desc: 'Bundesland, Stadt, Heim, Station, Stockwerk', max: 5 },
  { title: 'Merkfähigkeit', desc: '3 Begriffe nachsprechen: Auto, Blume, Kerze', max: 3 },
  { title: 'Aufmerksamkeit', desc: '100 minus 7 (5×) oder „STUHL" rückwärts', max: 5 },
  { title: 'Erinnerung', desc: 'Die 3 Begriffe erneut abrufen', max: 3 },
  { title: 'Benennen', desc: 'Bleistift und Uhr benennen', max: 2 },
  { title: 'Nachsprechen', desc: '„Kein Wenn und Aber"', max: 1 },
  { title: '3-Stufen-Befehl', desc: 'Papier nehmen, falten, auf den Boden legen', max: 3 },
  { title: 'Lesen + Ausführen', desc: '„SCHLIESSEN SIE DIE AUGEN"', max: 1 },
  { title: 'Satz schreiben', desc: 'Einen vollständigen Satz schreiben', max: 1 },
  { title: 'Visuokonstruktion', desc: 'Zwei überlappende Fünfecke abzeichnen', max: 1 }
];

function labelForCount(n, max) {
  if (max === 1) return n === 0 ? 'Nicht / falsch' : 'Richtig';
  if (n === 0) return 'Keine richtig';
  if (n === max) return 'Alle ' + max + ' richtig';
  return n + ' von ' + max + ' richtig';
}

export function startMmst() {
  showIntro('MMST', INTRO, run);
}

function run() {
  S.state = { type: 'mmst', step: 0, answers: [] };
  document.getElementById('assessment-title').textContent = 'MMST';
  renderStep();
  show('screen-assessment');
}

function renderStep() {
  const i = S.state.step;
  const q = MMST[i];
  document.getElementById('assessment-step').textContent = (i + 1) + '/' + MMST.length;
  const content = document.getElementById('assessment-content');
  content.innerHTML = '';

  const label = document.createElement('div');
  label.className = 'q-label';
  label.textContent = 'Aufgabe ' + (i + 1) + ' · max ' + q.max + ' Pkt.';
  content.appendChild(label);

  const title = document.createElement('div');
  title.className = 'q-title';
  title.textContent = q.title;
  content.appendChild(title);

  const desc = document.createElement('div');
  desc.className = 'q-desc';
  desc.textContent = q.desc;
  content.appendChild(desc);

  for (let n = 0; n <= q.max; n++) {
    const el = document.createElement('div');
    el.className = 'option';
    el.setAttribute('data-focus', '');
    const num = document.createElement('div');
    num.className = 'option-num';
    num.textContent = n;
    const txt = document.createElement('div');
    txt.className = 'option-text';
    txt.textContent = labelForCount(n, q.max);
    el.appendChild(num);
    el.appendChild(txt);
    const val = n;
    el.onclick = () => pick(val);
    content.appendChild(el);
  }

  const sum = S.state.answers.reduce((a, b) => a + b, 0);
  document.getElementById('assessment-footer-l').textContent = 'Teilscore ' + sum;
  document.getElementById('assessment-footer-r').textContent = S.state.answers.length + ' von ' + MMST.length;
  content.scrollTop = 0;
  resetFocus();
}

function pick(n) {
  S.state.answers.push(n);
  S.state.step++;
  if (S.state.step >= MMST.length) finish();
  else renderStep();
}

function finish() {
  const score = S.state.answers.reduce((a, b) => a + b, 0);
  let risk, hint;
  if (score >= 27) { risk = 'Keine Beeinträchtigung'; hint = 'Unauffälliger Befund. Normale Begleitung, Wiederholung nach 6 Monaten oder bei Veränderung.'; }
  else if (score >= 20) { risk = 'Leichte kognitive Beeinträchtigung'; hint = 'Verdacht auf leichte Einschränkung — Verlauf beobachten, ärztliche Abklärung empfehlen.'; }
  else if (score >= 10) { risk = 'Mittelschwere Demenz'; hint = 'Deutliche kognitive Einschränkung — Maßnahmenplan SIS TF3, strukturierte Tagesgestaltung, Biografiearbeit.'; }
  else { risk = 'Schwere Demenz'; hint = 'Ausgeprägte Einschränkung — intensive Begleitung, Sicherheit, Orientierungshilfen, Angehörigengespräch.'; }
  showResult({ title: 'MMST', label: 'Gesamtscore (0–30)', score: String(score), risk, hint });
}
