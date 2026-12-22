/** The path last reloaded and when, so a page that keeps failing is not reloaded in a loop. */
const KEY = 'yads-site-page-reload'
const RETRY_AFTER = 60_000

/** True the first time a path fails, and again only after a minute has passed. */
function claimReload(path: string) {
  // Offline, a reload would swap a working site for the browser's own error page.
  if (!navigator.onLine) return false
  try {
    const [lastPath, time] = JSON.parse(sessionStorage.getItem(KEY) ?? '[]') as [string?, number?]
    if (lastPath === path && Date.now() - (time ?? 0) < RETRY_AFTER) return false
    sessionStorage.setItem(KEY, JSON.stringify([path, Date.now()]))
    return true
  } catch {
    // With no storage there is no way to stop a loop, so don't start one.
    return false
  }
}

/**
 * Loads a page's file, and reloads the site once if it is missing.
 *
 * A deploy replaces every file, and a page's filename carries a hash of its
 * contents. A tab opened before the deploy still asks for the old name and gets
 * a 404, so the way to that page is the new build's `index.html`.
 *
 * `destination` is read only after a failure: the URL being navigated to, or
 * null if the reader has since gone somewhere else.
 */
export async function loadPage<T>(
  file: () => Promise<T>,
  path: string,
  destination: () => string | null,
): Promise<T> {
  try {
    return await file()
  } catch (error) {
    const url = destination()
    if (url === null || !claimReload(path)) throw error
    // The router moves the URL only once a page has loaded, so move it here.
    // Then `reload()` rather than `assign()`: it revalidates the HTML, which
    // Pages lets a browser cache for ten minutes.
    const { pathname, search, hash } = window.location
    if (url !== pathname + search + hash) window.history.pushState(null, '', url)
    window.location.reload()
    // Never settles, so the current page stays up until the reload replaces it.
    return new Promise<T>(() => {})
  }
}
