// Getting the newest release onto the device. An app opened from the Home Screen resumes rather than
// reloads, so the browser seldom checks for a new service worker by itself: this checks when the app comes
// back to the front and every 15 minutes, and "Update now" works even if the check has not finished.
let reg = null;
let applyWaiting = null;

export function setRegistration(r, apply) { reg = r; applyWaiting = apply; }

export async function checkForUpdate() {
  try { reg ||= await navigator.serviceWorker?.getRegistration(); await reg?.update(); } catch { /* offline */ }
  return !!reg?.waiting;
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/** Install the live release now. Uses the waiting worker when there is one; otherwise clears the old copy and reloads from the network. Saved data (localStorage) is not touched. */
export async function updateNow() {
  await checkForUpdate();
  for (let i = 0; i < 10 && reg?.installing && !reg.waiting; i++) await wait(500);
  if (reg?.waiting && applyWaiting) { applyWaiting(); setTimeout(() => location.reload(), 3000); return; }
  try {
    const regs = (await navigator.serviceWorker?.getRegistrations()) || [];
    await Promise.all(regs.map((r) => r.unregister()));
    const keys = (await caches?.keys()) || [];
    await Promise.all(keys.map((k) => caches.delete(k)));
  } catch { /* fall through to reload */ }
  location.replace(`${location.pathname}?u=${Date.now()}${location.hash}`);
}
