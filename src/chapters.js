import { startBraden } from './instruments/braden.js';
import { startPhillips } from './instruments/phillips.js';
import { startTinetti } from './instruments/tinetti.js';
import { startSturzcheck } from './instruments/sturzcheck.js';
import { startMna } from './instruments/mna.js';
import { startBristol } from './instruments/bristol.js';
import { startNRS } from './instruments/nrs.js';
import { startBesd } from './instruments/besd.js';
import { startEcpa } from './instruments/ecpa.js';
import { startOhat } from './instruments/ohat.js';
import { startMmst } from './instruments/mmst.js';
import { startBarthel } from './instruments/barthel.js';
import { startFrail } from './instruments/frail.js';
import { startFast } from './instruments/fast.js';

export const CHAPTERS = [
  {
    id: 'dekubitus', num: 1, name: 'Dekubitus', dnqp: 'Dekubitusprophylaxe',
    instruments: [
      { id: 'braden', name: 'Braden-Skala', sub: '6 Kriterien · 6–23', start: startBraden },
      { id: 'phillips', name: 'Fingertest Phillips', sub: 'Wegdrückbar?', start: startPhillips }
    ]
  },
  {
    id: 'sturz', num: 2, name: 'Sturz', dnqp: 'Sturzprophylaxe',
    instruments: [
      { id: 'tinetti', name: 'Tinetti-Test (POMA)', sub: 'Gleichgewicht + Gang · 0–26', start: startTinetti },
      { id: 'sturzcheckliste', name: 'Checkliste Sturzprophylaxe', sub: '10 Risikofaktoren · 0–10', start: startSturzcheck }
    ]
  },
  {
    id: 'ernaehrung', num: 3, name: 'Ernährung', dnqp: 'Ernährungsmanagement',
    instruments: [
      { id: 'mna', name: 'MNA-SF', sub: 'Mangelernährung · 0–14', start: startMna }
    ]
  },
  {
    id: 'kontinenz', num: 4, name: 'Kontinenz', dnqp: 'Kontinenzförderung',
    instruments: [
      { id: 'bristol', name: 'Bristol Stool Scale', sub: '7 Stuhlformen', start: startBristol }
    ]
  },
  {
    id: 'schmerz', num: 6, name: 'Schmerz', dnqp: 'Schmerzmanagement',
    instruments: [
      { id: 'nrs', name: 'NRS', sub: 'Schmerzintensität · 0–10', start: startNRS },
      { id: 'besd', name: 'BESD', sub: 'Schmerz bei Demenz · 0–10', start: startBesd },
      { id: 'ecpa', name: 'ECPA', sub: 'Schwere Demenz · 0–32', start: startEcpa }
    ]
  },
  {
    id: 'mund', num: 7, name: 'Mundgesundheit', dnqp: 'Mundgesundheit',
    instruments: [
      { id: 'ohat', name: 'OHAT', sub: '8 Kategorien · 0–16', start: startOhat }
    ]
  },
  {
    id: 'demenz', num: 8, name: 'Demenz', dnqp: 'Demenz',
    instruments: [
      { id: 'mmst', name: 'MMST', sub: '11 Aufgaben · 0–30', start: startMmst }
    ]
  },
  {
    id: 'mobilitaet', num: 9, name: 'Mobilität', dnqp: 'Mobilität',
    instruments: [
      { id: 'barthel', name: 'Barthel-Index', sub: '10 ADL · 0–100', start: startBarthel }
    ]
  },
  {
    id: 'screening', num: 10, name: 'Screening', dnqp: 'Screening',
    instruments: [
      { id: 'frail', name: 'FRAIL Scale', sub: 'Gebrechlichkeit · 0–5', start: startFrail },
      { id: 'fast', name: 'FAST-Test', sub: 'Schlaganfall · Notfall', start: startFast }
    ]
  }
];
