// "Install Saphal Hub" card: an Install app button where the browser offers its prompt (Chrome on
// Android, Windows and Mac), otherwise the steps for this device. Hidden once the app is installed.
import { isInstalled, canPrompt, promptInstall, installSteps, onInstallChange, platform } from '../lib/install.js';
import { icon } from '../lib/icons.js';
import { esc, toast } from '../lib/dom.js';

const HIDE = 'scil.installHide';
const where = { android: 'this phone', ios: 'this device', mac: 'this Mac', desktop: 'this computer' }[platform];

/** Fill slot with the card. dismissible: show a Not now button (Home). Returns a cleanup function. */
export function mountInstall(slot, { dismissible = false } = {}) {
  if (!slot) return () => {};
  const draw = () => {
    let hidden = false; try { hidden = dismissible && localStorage.getItem(HIDE) === '1'; } catch { /* blocked */ }
    if (isInstalled()) { slot.innerHTML = dismissible ? '' : `<p class="small">${icon('Check')} Installed on ${where}.</p>`; return; }
    if (hidden) { slot.innerHTML = ''; return; }
    slot.innerHTML = `<div class="${dismissible ? 'card card-pad install-card' : 'install-card'}">
      <div class="grow"><strong>Install Saphal Hub on ${where}</strong>
      <p class="small muted">${canPrompt() ? 'Opens from the home screen like any app, full screen, and works offline.' : esc(installSteps())}</p></div>
      <div class="btn-row">${canPrompt() ? `<button class="btn btn-primary" type="button" data-install>${icon('Download')} Install app</button>` : ''}${dismissible ? '<button class="btn" type="button" data-install-hide>Not now</button>' : ''}</div>
    </div>`;
  };
  const onClick = async (e) => {
    if (e.target.closest('[data-install]')) {
      const r = await promptInstall();
      if (r === 'accepted') toast('Installing Saphal Hub'); else if (r === 'unavailable') toast(installSteps());
      draw();
    } else if (e.target.closest('[data-install-hide]')) { try { localStorage.setItem(HIDE, '1'); } catch { /* blocked */ } draw(); }
  };
  slot.addEventListener('click', onClick);
  const off = onInstallChange(draw);
  draw();
  return () => { slot.removeEventListener('click', onClick); off(); };
}
