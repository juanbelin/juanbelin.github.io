// Shows a "New update" notice when a newer build is deployed while the page is open
// (or when the browser served a stale copy), and clears any leftover service worker
// and caches from the old Jekyll Chirpy blog.

const CHECK_EVERY_MS = 5 * 60 * 1000;
const notice = document.querySelector<HTMLElement>('[data-update-notice]');
const button = notice?.querySelector<HTMLButtonElement>('[data-update-reload]');
const dismiss = notice?.querySelector<HTMLButtonElement>('[data-update-dismiss]');
let dismissed = false;

async function clearLegacyServiceWorker() {
  try {
    if ('serviceWorker' in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map((registration) => registration.unregister()));
    }
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
    }
  } catch {
    // Storage can be blocked (private mode, site data disabled); nothing to clean then.
  }
}

async function checkForUpdate() {
  if (!notice || dismissed || !notice.hidden || document.visibilityState !== 'visible') return;
  try {
    const response = await fetch(`/version.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!response.ok) return;
    const { build } = await response.json();
    if (build && build !== __BUILD_ID__) notice.hidden = false;
  } catch {
    // Offline or blocked: try again on the next check.
  }
}

button?.addEventListener('click', async () => {
  button.disabled = true;
  await clearLegacyServiceWorker();
  location.reload();
});

dismiss?.addEventListener('click', () => {
  dismissed = true;
  if (notice) notice.hidden = true;
});

clearLegacyServiceWorker();
window.setTimeout(checkForUpdate, 2000);
window.setInterval(checkForUpdate, CHECK_EVERY_MS);
document.addEventListener('visibilitychange', checkForUpdate);
