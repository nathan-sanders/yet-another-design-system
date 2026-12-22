/**
 * The page a `?from=` link says to go back to, when it is a page of this app.
 * Anything else is undefined, and the caller falls back to its own default.
 *
 * It ends up in a router link's `to`, and React Router reads `//host`, `/\host`
 * and `https://host` as addresses outside the app. The query is whatever the
 * link's author typed, so without this check Back could leave the site.
 */
export function fromParam(params: URLSearchParams): string | undefined {
  const from = params.get('from')
  return from !== null && /^\/(?![\\/])/.test(from) ? from : undefined
}
