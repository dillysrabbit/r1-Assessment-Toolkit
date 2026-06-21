// Intro/Hinweis screen — shows a short usage guidance for an instrument
// before its first step. Each instrument calls showIntro() from its start
// function; the "Starten" button then runs the actual assessment.

import { show } from './dom.js';

export function showIntro(name, text, onStart) {
  document.getElementById('intro-title').textContent = name;
  document.getElementById('intro-text').textContent = text;
  document.getElementById('intro-start').onclick = onStart;
  show('screen-intro');
}
