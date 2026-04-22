// Focus navigation — scroll wheel, side button, keyboard fallback.
// Uses r1-create deviceControls for hardware events, with a manual
// DOM wheel listener as extra desktop fallback.

import { deviceControls } from 'r1-create';
import S from './state.js';

function getFocusables() {
  const active = document.querySelector('.screen.active');
  if (!active) return [];
  return Array.from(active.querySelectorAll('[data-focus]'));
}

function setFocus(i) {
  const list = getFocusables();
  if (!list.length) { S.focusIndex = 0; return; }
  S.focusIndex = Math.max(0, Math.min(list.length - 1, i));
  list.forEach((el, idx) => {
    el.classList.toggle('focused', idx === S.focusIndex);
  });
  const el = list[S.focusIndex];
  if (el && typeof el.scrollIntoView === 'function') {
    el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
}

export function resetFocus() {
  S.focusIndex = 0;
  setFocus(0);
}

function focusMove(delta) {
  const list = getFocusables();
  if (!list.length) return;
  const next = Math.max(0, Math.min(list.length - 1, S.focusIndex + delta));
  if (next !== S.focusIndex) setFocus(next);
}

function focusActivate() {
  const list = getFocusables();
  const el = list[S.focusIndex];
  if (el) el.click();
}

export function initFocus(goHomeFn) {
  // r1-create device controls — handles R1 hardware events + keyboard fallback
  deviceControls.init({
    sideButtonEnabled: true,
    scrollWheelEnabled: true,
    keyboardFallback: true,
  });

  deviceControls.on('scrollWheel', (data) => {
    focusMove(data.direction === 'down' ? 1 : -1);
  });

  deviceControls.on('sideButton', () => {
    focusActivate();
  });

  // Extra desktop fallback: DOM wheel events (r1-create's scroll wheel
  // listens to the R1 runtime's CustomEvents, not DOM wheel)
  document.addEventListener('wheel', (e) => {
    e.preventDefault();
    const now = Date.now();
    if (now - S.wheelLock < 80) return;
    S.wheelLock = now;
    focusMove(e.deltaY > 0 ? 1 : -1);
  }, { passive: false });

  // Extra desktop keys beyond what r1-create provides (arrows, Enter, Esc)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault(); focusMove(1);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault(); focusMove(-1);
    } else if (e.key === 'Enter') {
      e.preventDefault(); focusActivate();
    } else if (e.key === 'Escape' || e.key === 'Backspace') {
      e.preventDefault(); goHomeFn();
    }
  });
}
