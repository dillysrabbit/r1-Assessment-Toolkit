// Screen management and chapter navigation.

import S from './state.js';
import { resetFocus } from './focus.js';
import { getLastResult, formatTs } from './history.js';
import { CHAPTERS } from './chapters.js';

export function show(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  const c = document.getElementById(id).querySelector('.content');
  if (c) c.scrollTop = 0;
  resetFocus();
}

export function goHome() {
  S.state = {};
  S.currentChapter = null;
  renderHome();
  show('screen-home');
}

export function goChapter() {
  if (S.currentChapter) {
    renderChapter(S.currentChapter);
    show('screen-chapter');
  } else {
    show('screen-home');
  }
}

export function enterChapter(id) {
  S.currentChapter = id;
  renderChapter(id);
  show('screen-chapter');
}

export function renderHome() {
  const content = document.getElementById('home-content');
  content.innerHTML = '';
  CHAPTERS.forEach(ch => {
    const implCount = ch.instruments.filter(i => i.start).length;
    const hasAny = ch.instruments.length > 0;
    const item = document.createElement('div');
    item.className = 'list-item';
    if (hasAny) item.setAttribute('data-focus', '');
    const kap = document.createElement('div');
    kap.className = 'list-item-kap';
    kap.textContent = 'KAP ' + String(ch.num).padStart(2, '0');
    const title = document.createElement('div');
    title.className = 'list-item-title';
    title.textContent = ch.name;
    const sub = document.createElement('div');
    sub.className = 'list-item-sub';
    sub.textContent = ch.dnqp + ' · ' + implCount + '/' + ch.instruments.length;
    item.appendChild(kap);
    item.appendChild(title);
    item.appendChild(sub);
    item.onclick = () => enterChapter(ch.id);
    content.appendChild(item);
  });
}

export async function renderChapter(id) {
  const ch = CHAPTERS.find(c => c.id === id);
  if (!ch) return;
  document.getElementById('chapter-title').textContent = ch.name;
  document.getElementById('chapter-step').textContent = 'KAP ' + String(ch.num).padStart(2, '0');
  const content = document.getElementById('chapter-content');
  content.innerHTML = '';

  const dnqp = document.createElement('div');
  dnqp.className = 'chapter-dnqp';
  dnqp.textContent = ch.dnqp;
  content.appendChild(dnqp);

  if (!ch.instruments.length) {
    const empty = document.createElement('div');
    empty.className = 'chapter-empty';
    empty.textContent = 'Noch keine Instrumente hinterlegt.';
    content.appendChild(empty);
  } else {
    for (const inst of ch.instruments) {
      const item = document.createElement('div');
      item.className = 'list-item' + (inst.start ? '' : ' muted');
      if (inst.start) item.setAttribute('data-focus', '');
      const title = document.createElement('div');
      title.className = 'list-item-title';
      title.textContent = inst.name;
      const sub = document.createElement('div');
      sub.className = 'list-item-sub';

      // Show last result if available (async, non-blocking)
      let subText = inst.sub + (inst.start ? '' : ' · kommt bald');
      if (inst.start) {
        try {
          const last = await getLastResult(inst.id);
          if (last && last.score) {
            subText += ' · Letzte: ' + last.score;
          }
        } catch { /* ignore */ }
      }
      sub.textContent = subText;

      item.appendChild(title);
      item.appendChild(sub);
      if (inst.start) {
        item.onclick = () => inst.start();
      }
      content.appendChild(item);
    }
  }

  const impl = ch.instruments.filter(i => i.start).length;
  document.getElementById('chapter-footer-l').textContent = ch.dnqp;
  document.getElementById('chapter-footer-r').textContent = impl + '/' + ch.instruments.length;
}
