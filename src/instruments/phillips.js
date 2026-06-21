import { show } from '../dom.js';
import { showResult } from '../result.js';
import { showIntro } from '../intro.js';

const INTRO = 'Fingertest zur Unterscheidung von wegdrückbarer Rötung und Dekubitus Kategorie I. Mit dem Finger 3 Sekunden auf die gerötete Stelle drücken und den Druck lösen. Wird die Haut weiß (wegdrückbar), liegt ein Erythem vor; bleibt sie rot, ein Dekubitus Kat. I. Bei dunkler Haut zusätzlich auf Überwärmung und Verhärtung achten.';

export function startPhillips() {
  showIntro('Fingertest Phillips', INTRO, run);
}

function run() {
  document.getElementById('assessment-title').textContent = 'Phillips';
  document.getElementById('assessment-step').textContent = '';
  const content = document.getElementById('assessment-content');
  content.innerHTML = '';

  const label = document.createElement('div');
  label.className = 'q-label';
  label.textContent = 'Fingertest · 3 Sek. Druck';
  content.appendChild(label);

  const title = document.createElement('div');
  title.className = 'q-title';
  title.textContent = 'Rötung wegdrückbar?';
  content.appendChild(title);

  [
    { key: 'weg', mark: 'A', head: 'Wegdrückbar', hint: 'Rötung wird unter dem Finger weiß' },
    { key: 'nicht', mark: 'B', head: 'Nicht wegdrückbar', hint: 'Rötung bleibt unter dem Finger' }
  ].forEach(p => {
    const el = document.createElement('div');
    el.className = 'option';
    el.setAttribute('data-focus', '');
    const num = document.createElement('div');
    num.className = 'option-num';
    num.textContent = p.mark;
    const txt = document.createElement('div');
    txt.className = 'option-text';
    const h = document.createElement('div');
    h.className = 'opt-head';
    h.textContent = p.head;
    const s = document.createElement('div');
    s.className = 'opt-hint';
    s.textContent = p.hint;
    txt.appendChild(h);
    txt.appendChild(s);
    el.appendChild(num);
    el.appendChild(txt);
    el.onclick = () => pick(p.key);
    content.appendChild(el);
  });

  const warn = document.createElement('div');
  warn.className = 'phillips-hint';
  warn.textContent = 'Dunkle Haut: auf Überwärmung, Verfärbung und Verhärtung achten.';
  content.appendChild(warn);

  document.getElementById('assessment-footer-l').textContent = 'Fingertest';
  document.getElementById('assessment-footer-r').textContent = '1 Auswahl';
  show('screen-assessment');
}

function pick(key) {
  if (key === 'weg') {
    showResult({ title: 'Phillips', label: 'Befund', score: '', risk: 'Erythem · kein Dekubitus', hint: 'Wegdrückbare Rötung. Druckentlastung sofort, Kontrolle nach 2 Stunden.' });
  } else {
    showResult({ title: 'Phillips', label: 'Befund', score: '', risk: 'Dekubitus Kategorie I', hint: 'Nicht wegdrückbare Rötung. Sofort: Druckentlastung, Arzt, Wunddoku, Foto.' });
  }
}
