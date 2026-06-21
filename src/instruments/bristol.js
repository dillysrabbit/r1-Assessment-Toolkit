import { show } from '../dom.js';
import { resetFocus } from '../focus.js';
import { showResult } from '../result.js';
import { showIntro } from '../intro.js';

const INTRO = 'Klassifikation der Stuhlform zur Beurteilung von Verdauung und Kontinenz. Wähle den Typ (1–7), der dem beobachteten Stuhl am ehesten entspricht. Typ 1–2 = Obstipation, Typ 3–4 = Normalform, Typ 6–7 = Diarrhö. Im Stuhlprotokoll dokumentieren.';

const BRISTOL = [
  { n: 1, text: 'Einzelne, harte Klümpchen' },
  { n: 2, text: 'Wurstartig, klumpig' },
  { n: 3, text: 'Wurstartig mit Rissen' },
  { n: 4, text: 'Wurstartig, glatt und weich' },
  { n: 5, text: 'Weiche Klümpchen, glatte Ränder' },
  { n: 6, text: 'Breiig, ungeformte Stücke' },
  { n: 7, text: 'Wässrig, keine festen Bestandteile' }
];

const RESULTS = {
  1: { risk: 'Starke Obstipation', hint: 'Sehr harter Stuhl. Flüssigkeit steigern, Ballaststoffe, ggf. Laxanzien.' },
  2: { risk: 'Leichte Obstipation', hint: 'Eher hart. Ernährung und Trinkmenge prüfen.' },
  3: { risk: 'Normalform', hint: 'Tendenz leicht hart, aber im Normbereich.' },
  4: { risk: 'Idealform', hint: 'Optimale Stuhlkonsistenz. Keine Maßnahmen nötig.' },
  5: { risk: 'Tendenz Durchfall', hint: 'Weicher als Norm. Beobachten, Trinkmenge sichern.' },
  6: { risk: 'Leichter Durchfall', hint: 'Breiig — Ursache klären, Flüssigkeitsverlust beobachten.' },
  7: { risk: 'Starker Durchfall', hint: 'Wässrig — ärztliche Rücksprache, Flüssigkeitsbilanz, Infektionsschutz.' }
};

export function startBristol() {
  showIntro('Bristol Stool Scale', INTRO, run);
}

function run() {
  document.getElementById('assessment-title').textContent = 'Bristol';
  document.getElementById('assessment-step').textContent = '1–7';
  const content = document.getElementById('assessment-content');
  content.innerHTML = '';

  const label = document.createElement('div');
  label.className = 'q-label';
  label.textContent = 'Bristol Stool Scale';
  content.appendChild(label);
  const title = document.createElement('div');
  title.className = 'q-title';
  title.textContent = 'Stuhlform wählen';
  content.appendChild(title);

  BRISTOL.forEach(o => {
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

  document.getElementById('assessment-footer-l').textContent = 'Stuhlprotokoll';
  document.getElementById('assessment-footer-r').textContent = '1 Auswahl';
  show('screen-assessment');
}

function pick(n) {
  const r = RESULTS[n];
  showResult({ title: 'Bristol', label: 'Typ ' + n + ' von 7', score: String(n), risk: r.risk, hint: r.hint });
}
