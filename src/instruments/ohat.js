import S from '../state.js';
import { show } from '../dom.js';
import { resetFocus } from '../focus.js';
import { showResult } from '../result.js';
import { showIntro } from '../intro.js';

const INTRO = 'Strukturierte Inspektion der Mundgesundheit in 8 Kategorien. Mund mit guter Beleuchtung und Handschuhen inspizieren, Prothesen vorher herausnehmen. Je Kategorie 0–2 Punkte, Summe 0–16. Bei höheren Werten Maßnahmenplan anlegen bzw. zahnärztliche Abklärung veranlassen.';

const OHAT = [
  { title: 'Lippen', options: [{ n: 0, head: 'Glatt, rosa', hint: 'Feucht, intakt' }, { n: 1, head: 'Trocken, rissig', hint: 'Gerötete Mundwinkel' }, { n: 2, head: 'Ulzeration', hint: 'Geschwollen, Blutung, Belag' }] },
  { title: 'Zunge', options: [{ n: 0, head: 'Normal, rosa', hint: 'Feucht, unauffällig' }, { n: 1, head: 'Belegt, gerötet', hint: 'Glatt (Papillenatrophie)' }, { n: 2, head: 'Rissig, ulzeriert', hint: 'Geschwollen, Flecken' }] },
  { title: 'Zahnfleisch', options: [{ n: 0, head: 'Rosa, feucht', hint: 'Glatt, keine Blutung' }, { n: 1, head: 'Trocken, gerötet', hint: '1 Druckstelle, rau' }, { n: 2, head: 'Wund, Blutung', hint: 'Ulzeration, Schwellung' }] },
  { title: 'Speichel', options: [{ n: 0, head: 'Wässrig, reichlich', hint: 'Feuchte Schleimhaut' }, { n: 1, head: 'Klebrig, wenig', hint: 'Trockene Schleimhaut' }, { n: 2, head: 'Xerostomie', hint: 'Kein Fluss, dickflüssig' }] },
  { title: 'Natürliche Zähne', options: [{ n: 0, head: 'Keine Karies', hint: 'Keine Brüche' }, { n: 1, head: '1–3 Karies', hint: 'Oder stark abgenutzt' }, { n: 2, head: '≥4 Karies / <4 Zähne', hint: 'Abgebrochen, Schmerzen' }] },
  { title: 'Prothese', options: [{ n: 0, head: 'Gut sitzend', hint: 'Regelmäßig getragen, intakt' }, { n: 1, head: 'Locker / 1 Bruch', hint: 'Nur 1–2 Std./Tag getragen' }, { n: 2, head: 'Nicht getragen', hint: 'Mehrere Brüche, verloren' }] },
  { title: 'Orale Sauberkeit', options: [{ n: 0, head: 'Sauber', hint: 'Keine Reste, kein Zahnstein' }, { n: 1, head: 'Lokale Beläge', hint: 'Ein Bereich, Mundgeruch' }, { n: 2, head: 'Generalisiert', hint: 'Starker Mundgeruch' }] },
  { title: 'Zahnschmerzen', options: [{ n: 0, head: 'Keine Zeichen', hint: 'Verbal und Verhalten o.B.' }, { n: 1, head: 'Verbal / Verhalten', hint: 'Grimassen, Nahrungsverw.' }, { n: 2, head: 'Physisch sichtbar', hint: 'Schwellung, Abszess' }] }
];

export function startOhat() {
  showIntro('OHAT', INTRO, run);
}

function run() {
  S.state = { type: 'ohat', step: 0, answers: [] };
  document.getElementById('assessment-title').textContent = 'OHAT';
  renderStep();
  show('screen-assessment');
}

function renderStep() {
  const i = S.state.step;
  const q = OHAT[i];
  document.getElementById('assessment-step').textContent = (i + 1) + '/' + OHAT.length;
  const content = document.getElementById('assessment-content');
  content.innerHTML = '';

  const label = document.createElement('div');
  label.className = 'q-label';
  label.textContent = 'Kategorie ' + (i + 1);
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

  const sum = S.state.answers.reduce((a, b) => a + b, 0);
  document.getElementById('assessment-footer-l').textContent = 'Teilscore ' + sum;
  document.getElementById('assessment-footer-r').textContent = S.state.answers.length + ' von ' + OHAT.length;
  content.scrollTop = 0;
  resetFocus();
}

function pick(n) {
  S.state.answers.push(n);
  S.state.step++;
  if (S.state.step >= OHAT.length) finish();
  else renderStep();
}

function finish() {
  const score = S.state.answers.reduce((a, b) => a + b, 0);
  let risk, hint;
  if (score <= 3) { risk = 'Mundgesundheit ok'; hint = 'Keine auffälligen Befunde. Standardpflege fortführen, Wiederholung nach Plan (mind. 1×/Quartal).'; }
  else if (score <= 8) { risk = 'Veränderungen — Maßnahmen planen'; hint = 'Maßnahmenplan Mundgesundheit anlegen, Pflegeschritte anpassen, engmaschigere Kontrolle.'; }
  else { risk = 'Zahnarzt erforderlich'; hint = 'Zahnärztliche Abklärung nötig, Schmerzmanagement prüfen, Maßnahmen eskalieren (SIS TF2).'; }
  showResult({ title: 'OHAT', label: 'Gesamtscore (0–16)', score: String(score), risk, hint });
}
