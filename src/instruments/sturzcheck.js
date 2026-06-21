import S from '../state.js';
import { show } from '../dom.js';
import { resetFocus } from '../focus.js';
import { showResult } from '../result.js';
import { showIntro } from '../intro.js';

const INTRO = 'Strukturierte Erfassung von Sturz-Risikofaktoren (intrinsisch 1–6, extrinsisch 7–10). Markiere je Faktor, ob er vorliegt. Aus den vorliegenden Faktoren werden passende Interventionen abgeleitet. Ergänzt das Tinetti-Assessment um die Maßnahmenplanung.';

// Checkliste Sturzprophylaxe — 10 Risikofaktoren (intrinsisch 1–6, extrinsisch 7–10).
// Pro Faktor wird erfasst, ob er vorliegt (Nein 0 / Ja 1). Die Summe der vorliegenden
// Faktoren ergibt das Sturzrisiko; je Faktor sind passende Interventionen hinterlegt.
const STURZCHECK = [
  {
    part: 'Intrinsisch', title: '1 · Funktionseinbußen u. -beeinträchtigungen',
    desc: 'Körperbalance, Gangveränderungen, eingeschränkte Mobilität/Motorik/Sensibilität, Parkinson, Chorea Huntington, schlechter Allgemeinzustand',
    intervention: 'Gleichgewichts-/Aufsteh-/Gehübungen, Krankengymnastik, Niedrigbett, Abpolsterung'
  },
  {
    part: 'Intrinsisch', title: '2 · Seh- und Hörbeeinträchtigungen',
    desc: 'Reduzierte Kontrastwahrnehmung, eingeschränktes Seh-/Hörvermögen',
    intervention: 'Kontrolle der Seh- u. Hörhilfen, Nachtlicht, barrierefreies Wohnen'
  },
  {
    part: 'Intrinsisch', title: '3 · Beeinträchtigung Kognition u. Stimmung',
    desc: 'Demenz, M. Alzheimer, Debilität, Depression, Psychose, Verwirrtheit mit Störung von Wahrnehmung und Aufmerksamkeit',
    intervention: 'Vertraute Umgebung schaffen, Info/Schulung von Patient/Team/Angehörigen'
  },
  {
    part: 'Intrinsisch', title: '4 · Einschränkungen mit kurzzeitiger Ohnmacht',
    desc: 'Epilepsie oder andere Einschränkungen, die zu kurzzeitiger Ohnmacht führen können',
    intervention: 'Info und Schulung im Umgang mit der Erkrankung, engmaschige Beobachtung'
  },
  {
    part: 'Intrinsisch', title: '5 · Häufiges Wasserlassen / Inkontinenz',
    desc: 'Häufiger Harndrang, Inkontinenz, nächtliche Toilettengänge',
    intervention: 'Toilettentraining, erhöhter Toilettensitz'
  },
  {
    part: 'Intrinsisch', title: '6 · Angst vor Stürzen u. Sturzgeschichte',
    desc: 'Sturzangst, frühere Stürze in der Vorgeschichte',
    intervention: 'Vermeidung von Stress u. Hektik, sich Zeit lassen, Sturzereignisse dokumentieren'
  },
  {
    part: 'Extrinsisch', title: '7 · Gehhilfen / Hilfsmittel',
    desc: 'Werden Gehhilfen/Hilfsmittel verwendet bzw. wären sie nötig?',
    intervention: 'Schulung/Übung zur Benutzung von Hilfsmitteln'
  },
  {
    part: 'Extrinsisch', title: '8 · Kleidung / Schuhe',
    desc: 'Unsicheres Schuhwerk, ungeeignete Kleidung, fehlender fester Halt',
    intervention: 'Fester Halt in Schuhen, ABS-Socken, bequeme Kleidung'
  },
  {
    part: 'Extrinsisch', title: '9 · Medikamente',
    desc: 'Psychopharmaka, Antidepressiva, Neuroleptika, Sedativa, Benzodiazepine u. a.',
    intervention: 'Wirkung in Bezug auf Stürze beobachten und dokumentieren, Information an Arzt'
  },
  {
    part: 'Extrinsisch', title: '10 · Gefahrenquellen in/außerhalb der Räume',
    desc: 'Stolpergefahren, Hindernisse innerhalb und außerhalb der Räumlichkeiten',
    intervention: 'Bettbremsen ziehen, Stolperfallen entfernen, Umgebung sichern'
  }
];

export function startSturzcheck() {
  showIntro('Checkliste Sturzprophylaxe', INTRO, run);
}

function run() {
  S.state = { type: 'sturzcheck', step: 0, answers: [] };
  document.getElementById('assessment-title').textContent = 'Sturz-Checkliste';
  renderStep();
  show('screen-assessment');
}

function renderStep() {
  const i = S.state.step;
  const q = STURZCHECK[i];
  document.getElementById('assessment-step').textContent = (i + 1) + '/' + STURZCHECK.length;
  const content = document.getElementById('assessment-content');
  content.innerHTML = '';

  const label = document.createElement('div');
  label.className = 'q-label';
  label.textContent = q.part === 'Intrinsisch' ? 'Intrinsische Faktoren' : 'Extrinsische Faktoren';
  content.appendChild(label);

  const title = document.createElement('div');
  title.className = 'q-title';
  title.textContent = q.title;
  content.appendChild(title);

  const desc = document.createElement('div');
  desc.className = 'q-desc';
  desc.textContent = q.desc;
  content.appendChild(desc);

  const options = [{ n: 0, text: 'Nein — liegt nicht vor' }, { n: 1, text: 'Ja — Risikofaktor vorhanden' }];
  options.forEach(o => {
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
  document.getElementById('assessment-footer-l').textContent = 'Risikofaktoren ' + sum;
  document.getElementById('assessment-footer-r').textContent = S.state.answers.length + ' von ' + STURZCHECK.length;
  content.scrollTop = 0;
  resetFocus();
}

function pick(n) {
  S.state.answers.push(n);
  S.state.step++;
  if (S.state.step >= STURZCHECK.length) finish();
  else renderStep();
}

function finish() {
  const a = S.state.answers;
  const score = a.reduce((x, y) => x + y, 0);
  const intr = a.slice(0, 6).reduce((x, y) => x + y, 0);
  const extr = a.slice(6, 10).reduce((x, y) => x + y, 0);

  let risk;
  if (score === 0) risk = 'Kein dokumentiertes Sturzrisiko';
  else if (score <= 2) risk = 'Geringes Sturzrisiko';
  else if (score <= 4) risk = 'Erhöhtes Sturzrisiko';
  else risk = 'Hohes Sturzrisiko';

  let hint = 'Intrinsisch ' + intr + ' · Extrinsisch ' + extr + '. ';
  if (score === 0) {
    hint += 'Keine Risikofaktoren markiert — Standardprophylaxe, regelmäßige Wiederbeurteilung.';
  } else {
    const massnahmen = STURZCHECK.filter((q, i) => a[i] === 1).map(q => q.intervention);
    hint += 'Maßnahmen: ' + massnahmen.join('; ') + '.';
  }

  showResult({ title: 'Sturz-Checkliste', label: 'Risikofaktoren (0–10)', score: String(score), risk, hint });
}
