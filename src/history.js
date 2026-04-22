// Assessment history — persists results via r1-create storage.
// On a real R1 device, `storage.plain` talks to the Creation runtime's
// persistent key-value store (Base64-encoded). In a browser without the
// runtime bridge, the SDK falls back gracefully — we catch errors and
// use an in-memory map so the app never breaks.

import { storage } from 'r1-create';

const memoryFallback = new Map();
let useMemory = false;

function storageKey(instrumentId) {
  return 'assessment_last_' + instrumentId;
}

function historyListKey() {
  return 'assessment_history';
}

/**
 * Save an assessment result.
 * @param {string} instrumentId  e.g. 'braden', 'tinetti'
 * @param {object} result        { title, label, score, risk, hint }
 */
export async function saveResult(instrumentId, result) {
  const entry = {
    id: instrumentId,
    score: result.score,
    risk: result.risk,
    ts: Date.now(),
  };
  try {
    if (useMemory) throw new Error('fallback');
    await storage.plain.setItem(storageKey(instrumentId), entry);
    // Append to history list (last 50 entries)
    let list = await storage.plain.getItem(historyListKey()) || [];
    list.push(entry);
    if (list.length > 50) list = list.slice(-50);
    await storage.plain.setItem(historyListKey(), list);
  } catch {
    useMemory = true;
    memoryFallback.set(storageKey(instrumentId), entry);
  }
}

/**
 * Get the last result for an instrument.
 * @param {string} instrumentId
 * @returns {{ score: string, risk: string, ts: number } | null}
 */
export async function getLastResult(instrumentId) {
  try {
    if (useMemory) throw new Error('fallback');
    return await storage.plain.getItem(storageKey(instrumentId));
  } catch {
    useMemory = true;
    return memoryFallback.get(storageKey(instrumentId)) || null;
  }
}

/**
 * Format a timestamp as DD.MM. HH:MM for German locale.
 */
export function formatTs(ts) {
  const d = new Date(ts);
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  return dd + '.' + mm + '. ' + hh + ':' + min;
}
