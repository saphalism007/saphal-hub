// Important links (#/links) and the firm's services sheet (#/services).
import { LINK_GROUPS } from '../config/links.js';
import { SERVICES, SECTORS, CONTACT } from '../config/services.js';
import { SITE } from '../config/site.js';
import { moduleById } from '../config/modules.js';
import { esc } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { pageHead } from './_parts.js';

const host = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '');

function linksPage() {
  const groups = LINK_GROUPS.map((g) => `<section class="section">
    <div class="section-head"><h2 class="section-title">${esc(g.title)}</h2></div>
    <div class="grid">${g.links.map(([name, url, note]) => `<a class="card card-pad lk-card" href="${esc(url)}" target="_blank" rel="noopener">
      <span class="lk-name">${esc(name)}</span><span class="lk-note">${esc(note)}</span><span class="lk-host">${icon('Globe')}${esc(host(url))}</span></a>`).join('')}</div>
  </section>`).join('');
  return {
    title: 'Important links',
    html: `${pageHead('Important links', 'Official sites for tax, company, payroll, regulators, law and standards. Each opens in a new tab.')}
      <div class="lk-filter"><input class="input" type="search" id="lk-q" placeholder="Filter links" aria-label="Filter links"></div>
      <div id="lk-list">${groups}</div>`,
    mount(root) {
      const q = root.querySelector('#lk-q');
      const onInput = () => {
        const t = q.value.trim().toLowerCase();
        root.querySelectorAll('#lk-list .section').forEach((sec) => {
          let any = false;
          sec.querySelectorAll('.lk-card').forEach((c) => { const hit = !t || c.textContent.toLowerCase().includes(t); c.hidden = !hit; any ||= hit; });
          sec.hidden = !any;
        });
      };
      q.addEventListener('input', onInput);
      return () => q.removeEventListener('input', onInput);
    },
  };
}

function servicesText() {
  return [`${SITE.firmLong}`, `${SITE.proprietor}`, '',
    ...SERVICES.flatMap((g) => [g.heading, ...g.items.map((i) => `  - ${i}`), '']),
    `Sectors: ${SECTORS.join(', ')}`, '',
    `Phone: ${CONTACT.phone}`, `Email: ${CONTACT.email}`, `Web: ${SITE.website}`, CONTACT.address].join('\n');
}

function servicesPage() {
  const groups = SERVICES.map((g) => `<div class="card card-pad stack">
    <h2 class="sv-head">${esc(g.heading)}</h2>
    <ul class="sv-list">${g.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
    <div class="sv-see">${g.see.map((id) => moduleById(id)).filter(Boolean).map((m) => `<a href="#/m/${m.id}">${esc(m.short || m.title)}</a>`).join(', ')}</div>
  </div>`).join('');
  return {
    title: 'Our services',
    html: `${pageHead(SITE.firmLong, `${SITE.proprietor}. Areas of practice, to show or send to a client.`, 'Services')}
      <div class="grid-2">${groups}</div>
      <section class="section"><div class="section-head"><h2 class="section-title">Sectors served</h2></div>
        <div class="card card-pad">${SECTORS.map(esc).join(', ')}</div></section>
      <section class="section"><div class="section-head"><h2 class="section-title">Contact</h2></div>
        <div class="card card-pad stack">
          <a href="tel:${CONTACT.phone.replace(/-/g, '')}">${icon('Phone')} ${esc(CONTACT.phone)}</a>
          <a href="mailto:${CONTACT.email}">${icon('Mail')} ${esc(CONTACT.email)}</a>
          <a href="${SITE.website}" target="_blank" rel="noopener">${icon('Globe')} ${esc(SITE.websiteLabel)}</a>
          <span>${esc(CONTACT.address)}</span>
          <div class="btn-row"><button class="btn btn-primary" id="sv-copy">Copy as message</button><button class="btn" id="sv-share">Share</button></div>
          <div class="muted" id="sv-msg" role="status"></div>
        </div></section>`,
    mount(root) {
      const msg = root.querySelector('#sv-msg');
      const onClick = async (e) => {
        const id = e.target.closest('button')?.id;
        if (id === 'sv-copy') { try { await navigator.clipboard.writeText(servicesText()); msg.textContent = 'Copied. Paste it into Viber, WhatsApp or email.'; } catch { msg.textContent = 'Copy was blocked by the browser.'; } }
        if (id === 'sv-share') {
          if (navigator.share) navigator.share({ title: SITE.firmLong, text: servicesText() }).catch(() => {});
          else { try { await navigator.clipboard.writeText(servicesText()); msg.textContent = 'Copied.'; } catch { /* nothing */ } }
        }
      };
      root.addEventListener('click', onClick);
      return () => root.removeEventListener('click', onClick);
    },
  };
}

export function render({ path }) {
  return path.startsWith('/services') ? servicesPage() : linksPage();
}
