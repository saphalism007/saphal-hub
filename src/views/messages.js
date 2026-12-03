// Client messages (#/messages): ready texts for reminders, document requests and fee follow ups, in English
// and simple Nepali, filled with the client's details. Send through WhatsApp, Viber, SMS, email or the share sheet;
// the message only leaves when the owner presses send in that app.
import { store } from '../lib/store.js';
import { billTotals } from '../lib/bills.js';
import { SITE } from '../config/site.js';
import { CONTACT } from '../config/services.js';
import { adToBs, MONTHS_EN, MONTHS_NP, formatBs } from '../lib/nepali-date.js';
import { toDevanagari, nepaliGroup } from '../lib/words.js';
import { esc, copyText, toast } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { pageHead } from './_parts.js';

// {name} contact or client, {month} last BS month, {due} a date, {amount} outstanding fee, {fy} last fiscal year, {firm}, {phone}
const T = [
  { id: 'vat-docs', title: 'Monthly bills for VAT and TDS',
    en: 'Dear {name}, please send the sales and purchase bills, bank statement and salary details for {month} by {due}, so that we can file the VAT and TDS returns on time by the 25th. Thank you. {firm}',
    ne: 'नमस्ते {name}, {month} महिनाको VAT र TDS विवरण २५ गतेभित्र बुझाउनुपर्ने भएकाले सो महिनाको बिक्री र खरिद बिल, बैंक स्टेटमेन्ट र तलबको विवरण {due} भित्र पठाइदिनुहोला। धन्यवाद। {firm}' },
  { id: 'deadline', title: 'Deadline reminder',
    en: 'Dear {name}, a reminder that {what} is due on {due}. Please let us know if anything is pending from your side. {firm}',
    ne: 'नमस्ते {name}, {what} को अन्तिम मिति {due} हो। तपाईंको तर्फबाट केही बाँकी भए जानकारी गराइदिनुहोला। {firm}' },
  { id: 'advance-tax', title: 'Advance tax instalment',
    en: 'Dear {name}, the advance tax instalment is due by {due}. Please share the income and expense figures up to date so that we can work out the amount. {firm}',
    ne: 'नमस्ते {name}, अग्रिम करको किस्ता {due} भित्र तिर्नुपर्ने छ। रकम निकाल्न अहिलेसम्मको आम्दानी र खर्चको विवरण पठाइदिनुहोला। {firm}' },
  { id: 'audit-docs', title: 'Documents for the audit',
    en: 'Dear {name}, to start the audit for FY {fy}, please send: trial balance and ledgers, bank statements and reconciliations for all accounts, VAT and TDS returns, fixed asset list, stock count sheet, loan statements, salary sheets with SSF deposits, and minutes of board meetings. {firm}',
    ne: 'नमस्ते {name}, आर्थिक वर्ष {fy} को लेखापरीक्षण सुरु गर्न यी कागजात पठाइदिनुहोला: ट्रायल ब्यालेन्स र खाताहरू, सबै बैंक खाताको स्टेटमेन्ट र मिलान, VAT र TDS विवरण, स्थिर सम्पत्तिको सूची, मौज्दात गणना, ऋणको स्टेटमेन्ट, SSF सहितको तलब पाना, र सञ्चालक समितिका निर्णयहरू। {firm}' },
  { id: 'itr', title: 'Income tax return',
    en: 'Dear {name}, the income tax return for FY {fy} is due by Ashwin end. Please send the final accounts or the documents still pending so that we can file on time and avoid fees and interest. {firm}',
    ne: 'नमस्ते {name}, आर्थिक वर्ष {fy} को आय विवरण असोज मसान्तभित्र बुझाउनुपर्ने छ। शुल्क र ब्याजबाट बच्न बाँकी कागजात छिट्टै पठाइदिनुहोला। {firm}' },
  { id: 'agm', title: 'AGM and OCR return',
    en: 'Dear {name}, the AGM for FY {fy} and the annual return to the Office of the Company Registrar are due by Poush end. Shall we fix a date for the board meeting to approve the accounts? {firm}',
    ne: 'नमस्ते {name}, आर्थिक वर्ष {fy} को वार्षिक साधारण सभा र कम्पनी रजिष्ट्रारको कार्यालयमा बुझाउनुपर्ने वार्षिक विवरणको म्याद पुस मसान्तसम्म छ। हिसाब स्वीकृत गर्न सञ्चालक समितिको बैठकको मिति तय गरौं? {firm}' },
  { id: 'fee', title: 'Fee reminder',
    en: 'Dear {name}, a gentle reminder that our fee of {amount} is outstanding. Kindly arrange the payment at your convenience. Thank you for your continued trust. {firm}',
    ne: 'नमस्ते {name}, हाम्रो सेवा शुल्क {amount} भुक्तानी हुन बाँकी छ। सुविधा अनुसार भुक्तानी गरिदिनुहुन अनुरोध छ। निरन्तर विश्वासका लागि धन्यवाद। {firm}' },
  { id: 'thanks', title: 'Payment received',
    en: 'Dear {name}, we have received your payment. Thank you. Please send the TDS deposit details once deposited. {firm}',
    ne: 'नमस्ते {name}, तपाईंको भुक्तानी प्राप्त भयो। धन्यवाद। TDS दाखिला भएपछि त्यसको विवरण पठाइदिनुहोला। {firm}' },
  { id: 'meeting', title: 'Meeting confirmation',
    en: 'Dear {name}, confirming our meeting on {due}. Please bring {what}. {firm}',
    ne: 'नमस्ते {name}, {due} मा हाम्रो भेट तय भएको छ। कृपया {what} लिएर आउनुहोला। {firm}' },
];

function defaults() {
  const bs = adToBs(new Date());
  const pm = bs.m === 1 ? 12 : bs.m - 1;
  const fyStart = bs.m >= 4 ? bs.y - 1 : bs.y - 2;
  return { pm, due: { y: bs.y, m: bs.m, d: 20 }, fy: `${fyStart}/${String((fyStart + 1) % 100).padStart(2, '0')}` };
}

export function render({ query }) {
  const s = store.get();
  const d = defaults();
  const cid = query.get('client') || '';
  return {
    title: 'Client messages',
    html: `${pageHead('Client messages', 'Ready texts for reminders, document requests and fees, in English or simple Nepali. Pick a client, check the text, then send through the app you use.', '<a href="#/work">Work</a>')}
      <div class="calc">
        <form class="card card-pad calc-inputs stack" id="ms" autocomplete="off" onsubmit="return false">
          <div class="field"><label for="ms-c">Client</label><select class="input" id="ms-c" name="client"><option value="">No client</option>${s.clients.filter((c) => !c.archived).map((c) => `<option value="${c.id}"${c.id === cid ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>
          <div class="field"><label for="ms-t">Message</label><select class="input" id="ms-t" name="tpl">${T.map((t) => `<option value="${t.id}">${esc(t.title)}</option>`).join('')}</select></div>
          <div class="chips-row" id="ms-lang"><button class="chip" type="button" data-lang="en" aria-pressed="true">English</button><button class="chip" type="button" data-lang="ne" aria-pressed="false">नेपाली</button></div>
          <div class="row2"><div class="field"><label for="ms-due">Date to mention</label><input class="input" id="ms-due" name="due" data-bs-date autocomplete="off" value="${esc(formatBs(d.due))}"></div>
            <div class="field"><label for="ms-what">What is due or to bring</label><input class="input" id="ms-what" name="what" value="VAT and TDS return"></div></div>
        </form>
        <section class="calc-output">
          <textarea class="input ms-text" id="ms-text" rows="9" aria-label="Message text"></textarea>
          <div class="btn-row" style="margin-top:var(--s-2)">
            <button class="btn btn-primary" type="button" data-send="share">${icon('Share2')} Share</button>
            <a class="btn" data-send="wa" target="_blank" rel="noopener">WhatsApp</a>
            <a class="btn" data-send="viber">Viber</a>
            <a class="btn" data-send="sms">SMS</a>
            <a class="btn" data-send="mail">${icon('Mail')} Email</a>
            <button class="btn" type="button" data-send="copy">${icon('Copy')} Copy</button>
          </div>
          <p class="xsmall muted">Edit the text freely before sending. Nothing is sent from here: each button opens the app with the text ready.</p>
        </section>
      </div>`,
    mount(root) {
      const form = root.querySelector('#ms'); const out = root.querySelector('#ms-text');
      let lang = 'en';
      const fill = () => {
        const st = store.get();
        const c = st.clients.find((x) => x.id === form.client.value);
        const tpl = T.find((t) => t.id === form.tpl.value);
        const due = (st.bills || []).filter((b) => b.clientId === c?.id).reduce((n, b) => { const t = billTotals(b); return n + (t.status === 'draft' ? 0 : t.due); }, 0);
        const ne = lang === 'ne';
        const vals = {
          name: c?.contact || c?.name || (ne ? 'महोदय' : 'Sir or Madam'),
          month: ne ? MONTHS_NP[d.pm - 1] : MONTHS_EN[d.pm - 1],
          due: form.due.value, what: form.what.value,
          amount: due ? (ne ? `रु ${toDevanagari(nepaliGroup(due, 0))}` : `NPR ${nepaliGroup(due, 0)}`) : (ne ? 'रकम' : 'the amount billed'),
          fy: ne ? toDevanagari(d.fy) : d.fy,
          firm: `${SITE.firmLong}, ${CONTACT.phone}`,
        };
        out.value = tpl[lang].replace(/\{(\w+)\}/g, (m, k) => vals[k] ?? m);
        const text = encodeURIComponent(out.value);
        const phone = (c?.phone || '').replace(/[^\d+]/g, '');
        root.querySelector('[data-send="wa"]').href = `https://wa.me/${phone.replace(/^\+/, '')}?text=${text}`;
        root.querySelector('[data-send="viber"]').href = `viber://forward?text=${text}`;
        root.querySelector('[data-send="sms"]').href = `sms:${phone}${/iPhone|iPad|Mac/.test(navigator.userAgent) ? '&' : '?'}body=${text}`;
        root.querySelector('[data-send="mail"]').href = `mailto:${c?.email || ''}?subject=${encodeURIComponent(tpl.title)}&body=${text}`;
      };
      const syncLinks = () => {
        const text = encodeURIComponent(out.value);
        ['wa', 'viber', 'sms', 'mail'].forEach((k) => { const a = root.querySelector(`[data-send="${k}"]`); a.href = a.href.replace(/(text=|body=)[^&]*$/, `$1${text}`); });
      };
      const onClick = async (e) => {
        const l = e.target.closest('[data-lang]');
        if (l) { lang = l.dataset.lang; root.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b === l))); fill(); return; }
        const sendBtn = e.target.closest('[data-send]');
        if (sendBtn?.dataset.send === 'copy') { if (await copyText(out.value)) toast('Copied'); }
        if (sendBtn?.dataset.send === 'share') { if (navigator.share) navigator.share({ text: out.value }).catch(() => {}); else if (await copyText(out.value)) toast('Copied'); }
      };
      form.addEventListener('change', fill); form.addEventListener('input', fill);
      out.addEventListener('input', syncLinks);
      root.addEventListener('click', onClick);
      fill();
      return () => root.removeEventListener('click', onClick);
    },
  };
}
