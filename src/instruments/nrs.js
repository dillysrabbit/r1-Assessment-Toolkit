import { show } from '../dom.js';
import { resetFocus } from '../focus.js';
import { showResult } from '../result.js';

export function startNRS() {
  show('screen-nrs');
}

export function pickNRS(n) {
  let risk, hint;
  if (n === 0) { risk = 'Kein Schmerz'; hint = 'Keine Intervention nötig. Nächste Erhebung nach Plan.'; }
  else if (n <= 3) { risk = 'Leichter Schmerz'; hint = 'Nicht-medikamentöse Maßnahmen, Beobachtung, ggf. Bedarfsmedikation.'; }
  else if (n <= 6) { risk = 'Mäßiger Schmerz'; hint = 'Schmerzmanagement prüfen, Analgesie-Schema anpassen, Arzt informieren.'; }
  else { risk = 'Starker Schmerz'; hint = 'Sofortige Intervention, Analgesie eskalieren, ärztliche Rücksprache.'; }
  showResult({ title: 'NRS', label: 'Schmerzintensität (0–10)', score: String(n), risk, hint });
}
