import { pageHead } from './_parts.js';
import { adToBs, fiscalYear } from '../lib/nepali-date.js';
import { icon } from '../lib/icons.js';

export function render() {
  const fy = fiscalYear(adToBs(new Date()));
  return {
    title: 'Deadlines',
    html: `${pageHead('Deadlines', `The compliance command center for every client, FY ${fy}.`)}
      <div class="card card-pad stack">
        <p>Built in Phase 8. It will let you:</p>
        <ul class="planned" style="columns:1">
          <li>Add, edit and delete clients, and tick the compliances that apply: TDS, VAT, SSF, advance tax, income tax return, OCR annual return, AGM, audit, and your own.</li>
          <li>Generate due dates automatically in BS with AD equivalents, using the calendar checked against Hamro Patro.</li>
          <li>See each one as upcoming, due within 7 days, overdue or done, with filters by client and compliance.</li>
          <li>See the next deadlines across all clients on Home.</li>
        </ul>
        <p class="small muted">Client data will stay on your device and be included in Settings, Export.</p>
        <div class="btn-row"><a class="btn" href="#/tools/calendar">${icon('CalendarDays')}Nepali calendar</a></div>
      </div>`,
  };
}
