import './style.css';
import { initFocus } from './focus.js';
import { goHome, goChapter, renderHome } from './dom.js';
import { pickNRS } from './instruments/nrs.js';

// Expose navigation functions for HTML onclick attributes
window.goHome = goHome;
window.goChapter = goChapter;
window.pickNRS = pickNRS;

// Boot
initFocus(goHome);
renderHome();
goHome();
