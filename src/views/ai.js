// AI assistants (#/ai): Claude, ChatGPT, Gemini and NotebookLM one tap away. The links are the assistants'
// own web addresses; on iPhone, iPad and Mac they open the installed app when there is one (universal links).
// A question typed here is copied, and sent along where the assistant accepts it in the address.
import { esc, copyText } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { pageHead } from './_parts.js';

export const ASSISTANTS = [
  { id: 'claude', name: 'Claude', by: 'Anthropic', url: 'https://claude.ai/new', ask: (q) => `https://claude.ai/new?q=${encodeURIComponent(q)}`, note: 'Long documents, careful drafting, reading a notice or an agreement, and working through a computation step by step.' },
  { id: 'chatgpt', name: 'ChatGPT', by: 'OpenAI', url: 'https://chatgpt.com/', ask: (q) => `https://chatgpt.com/?q=${encodeURIComponent(q)}`, note: 'Quick drafts, letters and emails, spreadsheet formulas and general questions.' },
  { id: 'gemini', name: 'Gemini', by: 'Google', url: 'https://gemini.google.com/app', note: 'Works with Gmail, Drive and Docs on the same Google account. Paste the copied question.' },
  { id: 'notebooklm', name: 'NotebookLM', by: 'Google', url: 'https://notebooklm.google.com/', note: 'Upload Acts, circulars and study material, then ask questions answered only from those sources, with citations.' },
];

// Prompt starters for daily practice. {x} is replaced by what is typed in the box, when anything is.
const STARTERS = [
  ['Explain a section', 'Explain section {x} of the Income Tax Act 2058 of Nepal in plain words, with an example in NPR. Say which Finance Act last changed it.'],
  ['Reply to an IRD notice', 'Draft a polite reply to an Inland Revenue Department notice in Nepal about {x}. Keep it factual, cite the relevant section, and list the documents to attach.'],
  ['Letter to a client', 'Write a short, clear letter from a Chartered Accountant in Nepal to a client about {x}. Plain English, no jargon.'],
  ['Audit procedure', 'List audit procedures under Nepal Standards on Auditing for {x}, with the assertion each one tests.'],
  ['NFRS treatment', 'How is {x} accounted for under NFRS as adopted in Nepal? Give the journal entries and the disclosure needed.'],
  ['Excel formula', 'Write an Excel formula to {x}. Explain each part.'],
  ['Summarise this', 'Summarise the following in ten bullet points for a busy client, then list any deadlines or amounts mentioned:\n\n{x}'],
];

export function render() {
  return {
    title: 'AI assistants',
    html: `${pageHead('AI assistants', 'Open Claude, ChatGPT, Gemini or NotebookLM straight from here. On iPhone and iPad each opens its app when installed.')}
      <section class="card card-pad stack">
        <label for="ai-q" class="small"><strong>Your question</strong> <span class="muted">(optional)</span></label>
        <textarea class="input" id="ai-q" rows="4" placeholder="Type or paste a question. It is copied when you open an assistant."></textarea>
        <div class="chips-row" id="ai-starters">${STARTERS.map(([l], i) => `<button class="chip" type="button" data-starter="${i}">${esc(l)}</button>`).join('')}</div>
        <p class="xsmall muted">Remove client names, PAN and amounts that identify a client before you ask. Check every answer against the Act and this library: assistants can be out of date on Nepali law.</p>
      </section>
      <section class="section"><div class="grid">${ASSISTANTS.map((a) => `<div class="card card-pad lk-card">
        <span class="lk-name">${esc(a.name)} <span class="muted small">${esc(a.by)}</span></span>
        <span class="lk-note">${esc(a.note)}</span>
        <span class="btn-row learn-links">
          <a class="btn btn-primary" href="${esc(a.url)}" target="_blank" rel="noopener" data-ai="${a.id}">${icon('ExternalLink')} Open ${esc(a.name)}</a>
        </span></div>`).join('')}</div></section>
      <div class="muted small" id="ai-msg" role="status"></div>`,
    mount(root) {
      const q = root.querySelector('#ai-q');
      const msg = root.querySelector('#ai-msg');
      try { q.value = sessionStorage.getItem('scil.aiq') || ''; } catch { /* blocked */ }
      const save = () => { try { sessionStorage.setItem('scil.aiq', q.value); } catch { /* blocked */ } };
      const onClick = (e) => {
        const st = e.target.closest('[data-starter]');
        if (st) {
          const tpl = STARTERS[+st.dataset.starter][1];
          const cur = q.value.trim();
          q.value = tpl.replace('{x}', cur || '...');
          q.focus();
          if (!cur) { const i = q.value.indexOf('...'); q.setSelectionRange(i, i + 3); }
          save();
          return;
        }
        const link = e.target.closest('[data-ai]');
        if (!link) return;
        const text = q.value.trim();
        if (!text) return;
        const a = ASSISTANTS.find((x) => x.id === link.dataset.ai);
        copyText(text);
        if (a.ask) link.href = a.ask(text);
        msg.textContent = a.ask ? `Question sent to ${a.name}, and copied in case the app opens empty.` : `Question copied. Paste it in ${a.name}.`;
        setTimeout(() => { link.href = a.url; }, 500);
      };
      q.addEventListener('input', save);
      root.addEventListener('click', onClick);
      return () => { q.removeEventListener('input', save); root.removeEventListener('click', onClick); };
    },
  };
}
