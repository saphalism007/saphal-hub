// My Firm (#/firm): everything about the firm and the proprietor in one place: registrations, renewals with
// days left, profile and career, contact card to share, website, and private details sealed into the app as locked text.
import { FIRM, REGISTRATIONS, PROPRIETOR } from '../config/firm.js';
import { renewals } from '../lib/renewals.js';
import { store } from '../lib/store.js';
import { uid } from '../lib/work.js';
import { formatBs, formatAd, adToBs } from '../lib/nepali-date.js';
import { esc, copyText, toast } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { pageHead } from './_parts.js';

const TABS = [['overview', 'Overview'], ['renewals', 'Renewals'], ['profile', 'Profile and CV'], ['private', 'Private details']];
const LEFT = (r) => (r.done ? 'Done' : r.left < 0 ? `${-r.left} days overdue` : r.left === 0 ? 'Due today' : `${r.left} days left`);

function contactText() {
  return [FIRM.name, `${PROPRIETOR.name}, ICAN Membership No. 2358, COP No. 1596`, `Firm No. 1421, PAN ${FIRM.pan}`, FIRM.address, `Phone ${FIRM.phone}`, `Email ${FIRM.email}`, `Web ${FIRM.websiteLabel}`].join('\n');
}

function vcard() {
  return ['BEGIN:VCARD', 'VERSION:3.0', 'N:Maharjan;Saphal;;CA;', `FN:${PROPRIETOR.name}`, `ORG:${FIRM.name}`, 'TITLE:Proprietor',
    `TEL;TYPE=CELL:${FIRM.phone}`, `EMAIL:${FIRM.email}`, `URL:${FIRM.website}`, 'ADR;TYPE=WORK:;;Patan;Lalitpur;;;Nepal', 'END:VCARD'].join('\r\n');
}

function overview(s) {
  const alerts = renewals(s).filter((r) => !r.done && r.left <= 45);
  return `
    <div class="card card-pad firm-card">
      <img src="logo.svg" alt="" width="64" height="64">
      <div class="grow"><div class="firm-name">${esc(FIRM.name)}</div><div class="small" lang="ne">${esc(FIRM.nameNp)}</div>
        <div class="small muted">${esc(PROPRIETOR.name)}, Proprietor. ${esc(FIRM.type)}.</div></div>
    </div>
    ${alerts.length ? `<div class="card card-pad callout-verify section"><strong>Needs attention</strong>${alerts.map((r) => `<div class="small">${esc(r.title)}: ${esc(r.dueBs)}, ${esc(LEFT(r))}</div>`).join('')}<a class="small" href="#/firm?t=renewals">See renewals</a></div>` : ''}
    <section class="section"><div class="section-head"><h2 class="section-title">Registrations</h2></div>
      <div class="grid">${REGISTRATIONS.map((r) => `<div class="card card-pad lk-card"><span class="lk-note">${esc(r.label)}</span><span class="lk-name">${esc(r.value)}</span><span class="small">${esc(r.detail)}</span><span class="lk-host">${esc(r.by)}</span></div>`).join('')}</div></section>
    <section class="section"><div class="section-head"><h2 class="section-title">Contact</h2></div>
      <div class="card card-pad stack">
        <a href="${FIRM.website}" target="_blank" rel="noopener">${icon('Globe')} ${esc(FIRM.websiteLabel)}, the firm's website</a>
        <a href="tel:${FIRM.phone.replace(/-/g, '')}">${icon('Phone')} ${esc(FIRM.phone)}</a>
        <a href="mailto:${FIRM.email}">${icon('Mail')} ${esc(FIRM.email)}</a>
        <span>${esc(FIRM.address)}. Office: ${esc(FIRM.businessPlace)}.</span>
        <div class="btn-row"><button class="btn btn-primary" type="button" data-a="copy-card">${icon('Copy')} Copy firm details</button>
          <button class="btn" type="button" data-a="share-card">${icon('Share2')} Share</button>
          <button class="btn" type="button" data-a="vcard">${icon('UserPlus')} Save contact card</button>
          <a class="btn" href="#/services">${icon('BriefcaseBusiness')} Services sheet</a></div>
        <p class="xsmall muted">Use the firm details for engagement letters, bank and tender forms, and ICAN or IRD correspondence.</p>
      </div></section>`;
}

function renewalsTab(s) {
  const list = renewals(s);
  return `<div class="card"><div class="list">${list.map((r) => `<div class="list-item rn-${r.status}">
      <span class="grow"><span class="t">${esc(r.title)}</span><span class="s">${esc(r.dueBs)} (${esc(formatAd(r.due))}). ${esc(LEFT(r))}. ${esc(r.note)}</span></span>
      <span class="btn-row">${r.link ? `<a class="icon-btn" href="${esc(r.link)}" target="_blank" rel="noopener" aria-label="Open site">${icon('ExternalLink')}</a>` : ''}
      <button class="btn" type="button" data-done="${esc(`${r.key}|${r.dueIso}`)}" aria-pressed="${r.done}">${r.done ? 'Renewed' : 'Mark renewed'}</button>
      ${r.source === 'own' ? `<button class="icon-btn" type="button" data-del-item="${esc(r.id)}" aria-label="Remove">${icon('Trash2')}</button>` : ''}</span></div>`).join('')}</div></div>
    <form class="card card-pad stack section" id="rn-add" autocomplete="off" onsubmit="return false">
      <div class="label">Add your own renewal or expiry</div>
      <div class="row2"><div class="field"><label for="rn-t">What</label><input class="input" id="rn-t" placeholder="Driving licence, professional indemnity cover, CPE year end"></div>
      <div class="field"><label for="rn-d">Due or expiry date</label><input class="input" type="date" id="rn-d"></div></div>
      <div class="field"><label for="rn-n">Note</label><input class="input" id="rn-n"></div>
      <button class="btn btn-primary" type="button" data-a="add-item">${icon('Plus')} Add</button>
    </form>
    <p class="xsmall muted">Items due within 45 days also show on Home. Marking an item renewed moves it to the next cycle.</p>`;
}

function profileTab() {
  const P = PROPRIETOR;
  return `<div class="card card-pad stack"><div class="firm-name">${esc(P.name)} <span class="small" lang="ne">${esc(P.nameNp)}</span></div><div class="small muted">${esc(P.title)}</div><p>${esc(P.summary)}</p></div>
    <section class="section"><div class="section-head"><h2 class="section-title">Experience</h2></div>
      <div class="card"><div class="list">${P.experience.map((e) => `<div class="list-item"><span class="grow"><span class="t">${esc(e.role)}, ${esc(e.org)}</span><span class="s">${esc([e.from, e.to].filter(Boolean).join(' to '))}${e.place ? `, ${esc(e.place)}` : ''}</span>
        <ul class="small cv-points">${e.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></span></div>`).join('')}</div></div></section>
    <div class="grid-2 section">
      <section><div class="section-head"><h2 class="section-title">Qualifications</h2></div><div class="card card-pad"><ul class="cv-points">${P.qualifications.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></section>
      <section><div class="section-head"><h2 class="section-title">Achievements</h2></div><div class="card card-pad"><ul class="cv-points">${P.achievements.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><div class="small muted">Languages: ${esc(P.languages.join(', '))}</div></div></section>
    </div>
    <div class="btn-row section no-print"><button class="btn" type="button" onclick="print()">${icon('Printer')} Print profile</button><button class="btn" type="button" data-a="copy-cv">${icon('Copy')} Copy profile text</button></div>`;
}

function privateTab(s) {
  const p = s.profile?.private;
  const row = (k, v) => (v ? `<div class="list-item"><span class="grow"><span class="s">${esc(k)}</span><span class="t">${esc(v)}</span></span><button class="icon-btn" type="button" data-copy="${esc(v)}" aria-label="Copy ${esc(k)}">${icon('Copy')}</button></div>` : '');
  const body = p ? `<div class="card"><div class="list">
      ${row('Full name', `${p.fullName} (${p.fullNameNp})`)}
      ${row('Date of birth', `${p.dateOfBirthBs} BS, ${p.dateOfBirthAd} AD`)}
      ${row('Place of birth', p.placeOfBirth)}${row('Permanent address', p.permanentAddress)}
      ${row("Father's name", p.fatherName)}${row("Mother's name", p.motherName)}${row('Marital status', p.maritalStatus)}
      ${row('Citizenship No.', p.citizenship && `${p.citizenship.number}, issued ${p.citizenship.issuedBs} BS, ${p.citizenship.issuedBy}`)}
      ${row('National ID (NIN)', p.nationalId && `${p.nationalId.number}, issued ${p.nationalId.issuedAd}`)}
      ${row('Passport', p.passport && `${p.passport.number}, issued ${p.passport.issuedAd}, expires ${p.passport.expiryAd}${p.passport.issuedBy ? `, ${p.passport.issuedBy}` : ''}`)}
      ${row('Previous passport', p.previousPassport && `${p.previousPassport.number}, issued ${p.previousPassport.issuedAd}, replaced`)}
      ${row('Ward business certificate', p.wardRegistration && `No. ${p.wardRegistration.certificate}, registered ${p.wardRegistration.registeredBs} BS`)}
      ${row('ICAN firm renewal', p.icanFirmRenewal && `FY ${p.icanFirmRenewal.fiscalYear}, valid to ${p.icanFirmRenewal.validUpto}, receipt ${p.icanFirmRenewal.receipt}`)}
    </div></div>
    <div class="btn-row section"><button class="btn" type="button" data-a="forget">${icon('Trash2')} Remove private details from this device</button></div>`
    : `<form class="card card-pad stack" id="pv-open" autocomplete="off" onsubmit="return false">
      <p>Your citizenship, national ID and passport numbers, date of birth and family details are built into the app as locked text. Enter your passcode once on this device to open them.</p>
      <div class="field"><label for="pv-pass">Passcode</label><input class="input" id="pv-pass" type="password" autocomplete="current-password" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX"></div>
      <button class="btn btn-primary" type="submit" data-a="open-private" style="width:max-content">${icon('Lock')} Open private details</button>
      <p class="xsmall muted">The app is public, so these details stay locked for everyone else. Once opened they are kept on this device and in your own Google Drive if sync is on.</p></form>`;
  return `${body}
    <p class="xsmall muted section">Keep this screen private when you share your screen or hand over the device.</p>`;
}

export function render({ query }) {
  const tab = TABS.some(([k]) => k === query.get('t')) ? query.get('t') : 'overview';
  const s = store.get();
  const body = tab === 'renewals' ? renewalsTab(s) : tab === 'profile' ? profileTab() : tab === 'private' ? privateTab(s) : overview(s);
  return {
    title: 'My Firm',
    html: `${pageHead('My Firm', `${FIRM.name}: registrations, renewals, profile and contact details, all in one place. Today ${formatBs(adToBs(new Date()))}.`)}
      <div class="chips-row">${TABS.map(([k, l]) => `<a class="chip" href="#/firm?t=${k}" aria-pressed="${k === tab}">${l}</a>`).join('')}</div>
      <div class="section">${body}</div>`,
    mount(root) {
      const touch = (fn) => store.update((st) => { st.profile ||= { private: null, items: [], done: {} }; st.profile.items ||= []; st.profile.done ||= {}; fn(st.profile); st.profile.updatedAt = Date.now(); });
      const rerender = () => { location.hash = `#/firm?t=${tab}&r=${Date.now() % 1000}`; };
      const onClick = async (e) => {
        const a = e.target.closest('[data-a]')?.dataset.a;
        if (a === 'copy-card') { if (await copyText(contactText())) toast('Firm details copied'); }
        if (a === 'share-card') { if (navigator.share) navigator.share({ title: FIRM.name, text: contactText(), url: FIRM.website }).catch(() => {}); else if (await copyText(contactText())) toast('Copied'); }
        if (a === 'vcard') { const { downloadFile } = await import('../lib/share.js'); downloadFile('saphal-associates.vcf', 'text/vcard', vcard()); }
        if (a === 'copy-cv') { const P = PROPRIETOR; if (await copyText([P.name, P.title, '', P.summary, '', ...P.experience.map((x) => `${x.role}, ${x.org} (${[x.from, x.to].filter(Boolean).join(' to ')})`), '', ...P.qualifications].join('\n'))) toast('Profile copied'); }
        if (a === 'add-item') {
          const t = root.querySelector('#rn-t').value.trim(); const d = root.querySelector('#rn-d').value;
          if (!t || !d) { toast('Enter what and the date'); return; }
          touch((p) => p.items.push({ id: uid(), title: t, due: d, note: root.querySelector('#rn-n').value.trim() }));
          rerender();
        }
        if (a === 'open-private') {
          const btn = e.target.closest('[data-a]'); btn.disabled = true;
          try { const { unseal } = await import('../lib/sealed.js'); const pv = await unseal(root.querySelector('#pv-pass').value); touch((p) => { p.private = pv; }); toast('Private details opened'); rerender(); }
          catch (err) { toast(err.message || 'Could not open'); btn.disabled = false; }
        }
        if (a === 'forget' && confirm('Remove the private details from this device? You can open them again with your passcode.')) { touch((p) => { p.private = null; }); rerender(); }
        const dn = e.target.closest('[data-done]');
        if (dn) { const k = dn.dataset.done; touch((p) => { if (p.done[k]) delete p.done[k]; else p.done[k] = Date.now(); }); rerender(); }
        const del = e.target.closest('[data-del-item]');
        if (del) { touch((p) => { p.items = p.items.filter((x) => x.id !== del.dataset.delItem); }); rerender(); }
        const cp = e.target.closest('[data-copy]');
        if (cp && (await copyText(cp.dataset.copy))) toast('Copied');
      };
      root.addEventListener('click', onClick);
      return () => root.removeEventListener('click', onClick);
    },
  };
}
