// Nepal Rastra Bank foreign exchange rates, fetched live from the NRB public API and kept on the device
// so the last rates still show offline. Source: https://www.nrb.org.np/forex/ (API /api/forex/v1/rates).
// The cache lives in its own key, apart from the backup in scil.v1, because it is public data.

const KEY = 'scil.fx';
const API = 'https://www.nrb.org.np/api/forex/v1/rates';
const FRESH_MS = 3 * 60 * 60 * 1000;
export const FX_SOURCE = 'https://www.nrb.org.np/forex/';

const isoDay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Turns the NRB API reply into { date, published, rates: [{ iso, name, unit, buy, sell }] } for the latest day. */
export function parseNrb(json) {
  const days = json?.data?.payload || [];
  if (!days.length) return null;
  const day = [...days].sort((a, b) => String(b.date).localeCompare(String(a.date)))[0];
  const rates = (day.rates || []).map((r) => ({
    iso: r.currency?.iso3 || '',
    name: r.currency?.name || '',
    unit: +r.currency?.unit || 1,
    buy: parseFloat(r.buy) || 0,
    sell: parseFloat(r.sell) || 0,
  })).filter((r) => r.iso && (r.buy || r.sell));
  return { date: day.date, published: day.published_on || '', rates };
}

/** NPR for an amount of foreign currency (rate quoted per `unit`), or foreign currency for an NPR amount. */
export function convert(amount, r, { toNpr = true, side = 'buy' } = {}) {
  const per = (side === 'sell' ? r.sell : r.buy) / r.unit;
  if (!per) return 0;
  return toNpr ? amount * per : amount / per;
}

export function cachedForex() {
  try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch { return null; }
}

/** Latest rates. Uses the device copy when it is fresh; otherwise asks NRB, and falls back to the copy if offline. */
export async function loadForex({ force = false } = {}) {
  const cached = cachedForex();
  if (!force && cached && Date.now() - cached.fetchedAt < FRESH_MS && cached.date === isoDay(new Date())) return { ...cached, stale: false };
  try {
    const to = new Date();
    const from = new Date(to.getTime() - 7 * 86400000);
    const res = await fetch(`${API}?page=1&per_page=10&from=${isoDay(from)}&to=${isoDay(to)}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`NRB replied ${res.status}`);
    const out = parseNrb(await res.json());
    if (!out) throw new Error('NRB sent no rates');
    const saved = { ...out, fetchedAt: Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* storage blocked */ }
    return { ...saved, stale: false };
  } catch (e) {
    if (cached) return { ...cached, stale: true, error: e.message };
    throw new Error(navigator.onLine === false ? 'Offline, and no rates saved yet. Open this once while online.' : `Could not reach NRB (${e.message}).`);
  }
}
