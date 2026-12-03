// Routines (#/routine): the things you do every day, every week and every BS month, ticked off for the current
// period and ready again in the next. Shown on Work, Today too.
import { store } from '../lib/store.js';
import { routineNow, EVERY, ROUTINE_SEED } from '../lib/portfolio.js';
import { uid } from '../lib/work.js';
import { esc, toast } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { pageHead } from './_parts.js';

const EV = Object.fromEntries(EVERY);

/** Routine block for Today and for this page: unticked first. */
export function routineBlock(s, { manage = false } = {}) {
  const list = routineNow(s);
  if (!list.length) return manage ? '' : `<div class="card card-pad"><p class="small">Set up your daily, weekly and monthly routine once and tick it off each period. <a href="#/routine">Set up routines</a></p></div>`;
  const groups = EVERY.map(([k, l]) => [l, list.filter((r) => r.every === k)]).filter(([, l]) => l.length);
  return groups.map(([label, items]) => `<div class="rt-group"><div class="small muted">${label}. ${items.filter((r) => r.done).length} of ${items.length} done</div>
    <ul class="card list">${items.map((r) => `<li class="list-item rt-row${r.done ? ' is-done' : ''}"><label class="dl-tick"><input type="checkbox" data-rt="${esc(r.key)}"${r.done ? ' checked' : ''} aria-label="Done: ${esc(r.title)}"></label><span class="grow t">${esc(r.title)}</span>${manage ? `<button class="icon-btn" type="button" data-rt-del="${esc(r.id)}" aria-label="Delete routine">${icon('Trash2')}</button>` : ''}</li>`).join('')}</ul></div>`).join('');
}

/** Ticks or unticks a routine for its current period. */
export function toggleRoutine(key, on) {
  store.update((st) => {
    st.routineDone ||= {};
    if (on) { st.routineDone[key] = Date.now(); delete st.tombstones[`rd|${key}`]; }
    else { delete st.routineDone[key]; st.tombstones[`rd|${key}`] = Date.now(); }
  });
}

export function render() {
  const s = store.get();
  return {
    title: 'Routines',
    html: `${pageHead('Routines', 'Your daily, weekly and monthly routine. Tick each item when done; it comes back for the next day, week or BS month.', '<a href="#/work">Work</a>')}
      <div data-slot="rt">${routineBlock(s, { manage: true })}</div>
      <form class="card card-pad stack section" id="rt-add" autocomplete="off">
        <div class="row2"><div class="field"><label for="rt-t">New routine item</label><input class="input" id="rt-t" placeholder="For example Post petty cash vouchers"></div>
        <div class="field"><label for="rt-e">How often</label><select class="input" id="rt-e">${EVERY.map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}</select></div></div>
        <div class="btn-row"><button class="btn btn-primary" type="submit">${icon('Plus')} Add</button>${s.routines?.length ? '' : `<button class="btn" type="button" data-a="seed">${icon('ListChecks')} Start with an accountant's routine</button>`}</div>
      </form>`,
    mount(root) {
      const slot = root.querySelector('[data-slot="rt"]');
      const redraw = () => { slot.innerHTML = routineBlock(store.get(), { manage: true }); };
      const add = (title, every) => store.update((st) => { (st.routines ||= []).push({ id: uid(), title, every, order: Date.now(), updatedAt: Date.now() }); });
      const onSubmit = (e) => {
        e.preventDefault();
        const t = root.querySelector('#rt-t'); if (!t.value.trim()) return;
        add(t.value.trim(), root.querySelector('#rt-e').value); t.value = ''; redraw();
      };
      const onClick = (e) => {
        if (e.target.closest('[data-a="seed"]')) { ROUTINE_SEED.forEach(([ev, t]) => add(t, ev)); e.target.closest('[data-a="seed"]').remove(); redraw(); toast('Routine added. Edit it to suit you.'); }
        const del = e.target.closest('[data-rt-del]');
        if (del && confirm('Delete this routine item?')) { store.update((st) => { st.routines = st.routines.filter((r) => r.id !== del.dataset.rtDel); st.tombstones[del.dataset.rtDel] = Date.now(); }); redraw(); }
      };
      const onChange = (e) => { if (e.target.dataset.rt) { toggleRoutine(e.target.dataset.rt, e.target.checked); redraw(); } };
      root.addEventListener('submit', onSubmit); root.addEventListener('click', onClick); root.addEventListener('change', onChange);
      return () => { root.removeEventListener('submit', onSubmit); root.removeEventListener('click', onClick); root.removeEventListener('change', onChange); };
    },
  };
}
