import changelog from 'virtual:changelog';
import { esc } from '../lib/dom.js';
import { pageHead } from './_parts.js';
import { releaseState, checkRelease, onRelease, tallyText } from '../lib/release.js';

export function render() {
  const html = `${pageHead('Version history', 'What changed in each version, newest first. Recorded at the end of every working session.')}
    <div class="card card-pad tally-card" id="tally-card" style="max-width:760px;margin-bottom:var(--s-3)"></div>
    <div style="max-width:760px">
    ${changelog.entries.map((e, i) => `<article class="release${i === 0 ? ' current' : ''}">
        <h2>v${esc(e.version)}${i === 0 ? ' <span class="xsmall muted" style="font-weight:400">current</span>' : ''}</h2>
        <div class="date">${esc(e.date)}</div>
        <div class="body">${e.html.replace(/<p>/, '<p class="summary">')}</div>
      </article>`).join('') || '<div class="card"><div class="empty">No releases yet.</div></div>'}
    </div>`;
  return {
    title: 'Version history', html,
    mount(root) {
      const box = root.querySelector('#tally-card');
      const draw = (s) => {
        box.className = `card card-pad tally-card is-${s.status}`;
        box.innerHTML = `<strong>${s.status === 'tallied' ? 'Tallied' : s.status === 'behind' ? 'Update waiting' : 'Version check'}</strong>
          <div class="small">This copy: v${esc(s.local)}. Live release: ${s.live ? `v${esc(s.live)}` : 'not checked yet'}${s.at ? `, checked ${esc(new Date(s.at).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }))}` : ''}.</div>
          <div class="small muted">${esc(tallyText(s))}. The version at the end of each chat with the developer is the live release.</div>
          ${s.status === 'behind' ? '<button class="btn btn-primary" type="button" data-reload style="margin-top:8px">Update now</button>' : '<button class="btn" type="button" data-check style="margin-top:8px">Check again</button>'}`;
      };
      draw(releaseState());
      const off = onRelease(draw);
      const onClick = (e) => { if (e.target.closest('[data-check]')) checkRelease(); if (e.target.closest('[data-reload]')) import('../lib/updater.js').then((m) => m.updateNow()); };
      box.addEventListener('click', onClick);
      checkRelease();
      return () => { off(); box.removeEventListener('click', onClick); };
    },
  };
}
