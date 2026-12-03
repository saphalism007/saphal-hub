// Getting the newest release onto the device. An app opened from the Home Screen resumes rather than
// reloads, so the browser seldom checks for a new service worker by itself: this checks when the app comes
// back to the front and every 15 minutes, and "Update now" works even if the check has not finished.
let reg = null;
let applyWaiting = null;

export function setRegistration(r, apply) { reg = r; applyWaiting = apply; }

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// update() settles only once the whole offline copy (about 400 files) has downloaded, which can take a
// minute on a phone, so never wait on it for more than a few seconds.
export async function checkForUpdate(limit = 4000) {
  try {
    reg ||= await navigator.serviceWorker?.getRegistration();
    if (reg) await Promise.race([reg.update().catch(() => {}), wait(limit)]);
  } catch { /* offline */ }
  return !!reg?.waiting;
}

/** Install the live release now. Uses the waiting worker when there is one; otherwise clears the old copy and reloads from the network. Saved data (localStorage) is not touched. */
export async function updateNow() {
  await checkForUpdate(2500);
  if (reg?.waiting && applyWaiting) { applyWaiting(); setTimeout(() => location.reload(), 3000); return; }
  try {
    // Only this app's worker and caches: other apps on the same github.io address keep theirs.
    const scope = new URL('./', location.href).href;
    const regs = (await navigator.serviceWorker?.getRegistrations()) || [];
    await Promise.all(regs.filter((r) => r.scope === scope).map((r) => r.unregister()));
    const keys = (await caches?.keys()) || [];
    await Promise.all(keys.filter((k) => k.startsWith('scil-')).map((k) => caches.delete(k)));
  } catch { /* fall through to reload */ }
  location.replace(`${location.pathname}?u=${Date.now()}${location.hash}`);
}
