import { createContext, useContext } from 'react'

/**
 * Whether a page is being written out for something that reads rather than
 * looks: an agent, a search engine, a browser with no JavaScript. The build
 * renders every page once this way (`site/plain/`), and the shared parts answer
 * with what the page says instead of what it shows: an example's code instead
 * of its preview, a component's three tabs one after another, a prop's row
 * without its control.
 *
 * It is a context and not a second set of pages so there is one copy of the
 * words. A drawing with no words of its own is marked `data-demo` where it is,
 * and `site/plain/tree.ts` leaves it out.
 */
export const PlainContext = createContext(false)

export const usePlain = () => useContext(PlainContext)
