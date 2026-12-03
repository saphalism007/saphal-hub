// Learning hub (#/learn): every public GitHub project of the owner in one place, with the live site and the source.
import { LEARN_GROUPS, LEARN_ITEMS, GH_PROFILE } from '../config/github.js';
import { esc } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { pageHead } from './_parts.js';

const byRepo = Object.fromEntries(LEARN_ITEMS.map((x) => [x.repo, x]));

function card(x) {
  return `<div class="card card-pad lk-card learn-card" data-text="${esc(`${x.name} ${x.note} ${x.tags} ${x.repo}`.toLowerCase())}">
    <span class="lk-name">${esc(x.name)}</span>
    <span class="lk-note">${esc(x.note)}</span>
    <span class="btn-row learn-links">
      ${x.site ? `<a class="btn btn-primary" href="${esc(x.site)}" target="_blank" rel="noopener">${icon('Globe')} Open site</a>` : ''}
      <a class="btn" href="${esc(x.source)}" target="_blank" rel="noopener">${icon('CodeXml')} Source</a>
      <button class="btn" type="button" data-copy="${esc(x.site || x.source)}" aria-label="Copy link to ${esc(x.name)}">${icon('Copy')}</button>
    </span>
  </div>`;
}

export function render() {
  const groups = LEARN_GROUPS.map((g) => `<section class="section">
    <div class="section-head"><h2 class="section-title">${esc(g.title)}</h2></div>
    <div class="grid">${g.items.map((it) => card(byRepo[it.repo])).join('')}</div>
  </section>`).join('');
  return {
    title: 'Learning hub',
    html: `${pageHead('Learning hub', `All ${LEARN_ITEMS.length} public projects on GitHub, kept as study material. Open the live site, or read the source.`)}
      <div class="lk-filter"><input class="input" type="search" id="ln-q" placeholder="Filter projects" aria-label="Filter projects"></div>
      <div id="ln-list">${groups}</div>
      <section class="section"><div class="card card-pad stack">
        <span>Everything here is free to read. New projects appear on the GitHub profile first.</span>
        <div class="btn-row"><a class="btn" href="${GH_PROFILE}" target="_blank" rel="noopener">${icon('CodeXml')} GitHub profile</a>
        <button class="btn" type="button" id="ln-all">${icon('Copy')} Copy all links</button></div>
        <div class="muted" id="ln-msg" role="status"></div>
      </div></section>`,
    mount(root) {
      const q = root.querySelector('#ln-q');
      const msg = root.querySelector('#ln-msg');
      const copy = async (text, ok) => { try { await navigator.clipboard.writeText(text); msg.textContent = ok; } catch { msg.textContent = 'Copy was blocked by the browser.'; } };
      const onInput = () => {
        const t = q.value.trim().toLowerCase();
        root.querySelectorAll('#ln-list .section').forEach((sec) => {
          let any = false;
          sec.querySelectorAll('.learn-card').forEach((c) => { const hit = !t || t.split(/\s+/).every((w) => c.dataset.text.includes(w)); c.hidden = !hit; any ||= hit; });
          sec.hidden = !any;
        });
      };
      const onClick = (e) => {
        const b = e.target.closest('[data-copy]');
        if (b) return copy(b.dataset.copy, 'Link copied.');
        if (e.target.closest('#ln-all')) copy(LEARN_ITEMS.map((x) => `${x.name}: ${x.site || x.source}`).join('\n'), 'All links copied.');
      };
      q.addEventListener('input', onInput);
      root.addEventListener('click', onClick);
      return () => { q.removeEventListener('input', onInput); root.removeEventListener('click', onClick); };
    },
  };
}
