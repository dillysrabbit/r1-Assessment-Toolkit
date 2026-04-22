// Result screen — shows score, risk, hint, and saves to history.

import { show, goChapter } from './dom.js';
import { saveResult, getLastResult, formatTs } from './history.js';

export async function showResult(r) {
  document.getElementById('result-title').textContent = r.title;
  document.getElementById('result-label').textContent = r.label;
  const scoreEl = document.getElementById('result-score');
  if (r.score) {
    scoreEl.textContent = r.score;
    scoreEl.style.display = '';
  } else {
    scoreEl.style.display = 'none';
  }
  document.getElementById('result-risk').textContent = r.risk;
  document.getElementById('result-hint').textContent = r.hint;

  // Save to history via r1-create storage
  const instrumentId = r.title.toLowerCase().replace(/[^a-z]/g, '');
  await saveResult(instrumentId, r);

  // Show last-saved timestamp
  const historyEl = document.getElementById('result-history');
  if (historyEl) {
    try {
      const last = await getLastResult(instrumentId);
      if (last) {
        historyEl.textContent = 'Gespeichert · ' + formatTs(last.ts);
        historyEl.style.display = '';
      }
    } catch {
      historyEl.style.display = 'none';
    }
  }

  show('screen-result');
}
