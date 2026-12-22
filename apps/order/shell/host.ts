/**
 * On a wide screen the app runs inside a drawn phone (`DeviceStage`): the same
 * page again in an `<iframe>`, with `?framed` in its address. The iframe's
 * window is then exactly the phone's screen, so sheets, toasts, sticky bars and
 * breakpoints all behave as they would on the device.
 */
export const framed =
  new URLSearchParams(window.location.search).has('framed') && window.parent !== window

export interface HostMessage {
  source: 'yet-order'
  /** Where the app is now, for the outer address bar. */
  hash?: string
  title?: string
}

/** Tells the page around the phone, which keeps its address and title in step. */
export function tellHost(message: Omit<HostMessage, 'source'>) {
  if (framed) {
    window.parent.postMessage({ source: 'yet-order', ...message }, window.location.origin)
  }
}
