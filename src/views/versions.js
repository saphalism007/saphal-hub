import changelog from 'virtual:changelog';
import { esc } from '../lib/dom.js';
import { pageHead } from './_parts.js';

export function render() {
  const html = `${pageHead('Version history', 'What changed in each version, newest first. Recorded at the end of every working session.')}
    <div style="max-width:760px">
    ${changelog.entries.map((e, i) => `<article class="release${i === 0 ? ' current' : ''}">
        <h2>v${esc(e.version)}${i === 0 ? ' <span class="xsmall muted" style="font-weight:400">current</span>' : ''}</h2>
        <div class="date">${esc(e.date)}</div>
        <div class="body">${e.html.replace(/<p>/, '<p class="summary">')}</div>
      </article>`).join('') || '<div class="card"><div class="empty">No releases yet.</div></div>'}
    </div>`;
  return { title: 'Version history', html };
}
