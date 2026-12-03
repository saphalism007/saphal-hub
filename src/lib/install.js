// Installing the app to the home screen. Chrome on Android, Windows and Mac offers its own install
// prompt; the app keeps it and shows an Install app button. Safari on iPhone, iPad and Mac has no prompt,
// so the app shows the steps instead.
let deferred = null;
const listeners = new Set();
const ping = () => listeners.forEach((fn) => fn());

window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; ping(); });
window.addEventListener('appinstalled', () => { deferred = null; try { localStorage.setItem('scil.installed', '1'); } catch { /* blocked */ } ping(); });

const ua = navigator.userAgent;
export const platform = /Android/i.test(ua) ? 'android'
  : /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'ios'
    : /Macintosh/.test(ua) ? 'mac' : 'desktop';
export const isSafari = /Safari/.test(ua) && !/Chrome|CriOS|Edg|FxiOS|Firefox|SamsungBrowser/.test(ua);

export const isInstalled = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
export const canPrompt = () => !!deferred;
export const onInstallChange = (fn) => (listeners.add(fn), () => listeners.delete(fn));

/** Show the browser's own install prompt. Returns 'accepted', 'dismissed' or 'unavailable'. */
export async function promptInstall() {
  if (!deferred) return 'unavailable';
  const e = deferred; deferred = null;
  e.prompt();
  const { outcome } = await e.userChoice;
  ping();
  return outcome;
}

/** Plain steps for this device when there is no prompt to show. */
export function installSteps() {
  if (platform === 'ios') return isSafari ? 'Tap the Share button, then Add to Home Screen, then Add.' : 'Open this page in Safari, tap Share, then Add to Home Screen.';
  if (platform === 'android') return 'In Chrome, tap the three dot menu at the top right, then Add to Home screen (or Install app), then Install.';
  if (platform === 'mac' && isSafari) return 'In Safari, choose File, then Add to Dock.';
  return 'In Chrome or Edge, click the install icon at the right end of the address bar, or open the browser menu and choose Install Saphal Hub.';
}
