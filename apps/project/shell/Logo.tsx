import { cn } from '../../../src/lib/cn'
import { focusRing } from '../../../src/lib/focus'
import { home } from './routes'

/**
 * The YET wordmark — the same mark the nav stories draw (`Nav/story-logo.tsx`),
 * copied rather than imported because that file is a story fixture, not part of
 * the library. `currentColor`, so it follows `Nav Content/Primary`.
 */
export function Logo() {
  return (
    <svg width="36.57" height="16" viewBox="0 0 224 98" fill="none" aria-hidden>
      <path
        d="M17.2148 0C25.8372 0 32.8271 6.9899 32.8271 15.6123V46.7148C32.8273 49.7363 35.2773 52.1855 38.2988 52.1855C41.3202 52.1854 43.7694 49.7362 43.7695 46.7148V15.6123C43.7695 6.9899 50.7594 0 59.3818 0H60.9844C69.6068 0 76.5967 6.9899 76.5967 15.6123V76.1162C76.5965 88.2032 66.7989 98.0009 54.7119 98.001H9.90625C4.43525 98.001 0 93.5657 0 88.0947C0.000222648 82.6239 4.43538 78.1895 9.90625 78.1895H38.3252C41.3321 78.1893 43.7695 75.751 43.7695 72.7441C43.7694 69.7374 41.332 67.2999 38.3252 67.2998H21.8857C9.79874 67.2998 0.000245333 57.502 0 45.415V15.6123C0 6.9899 6.9899 0 15.6123 0H17.2148ZM109.779 32.667C115.169 32.667 119.538 37.0369 119.538 42.4268V46.7148C119.538 49.7363 121.988 52.1855 125.01 52.1855C128.031 52.1855 130.48 49.7363 130.48 46.7148V42.4268C130.48 37.0369 134.85 32.667 140.24 32.667H150.561C157.601 32.667 163.308 38.375 163.308 45.415C163.307 57.502 153.51 67.2998 141.423 67.2998H124.983C121.977 67.2998 119.538 69.7373 119.538 72.7441C119.538 75.7511 121.976 78.1895 124.983 78.1895H153.402C158.873 78.1897 163.307 82.624 163.308 88.0947C163.308 93.5656 158.873 98.0008 153.402 98.001H108.597C96.5096 98.001 86.7111 88.2033 86.7109 76.1162V48.2793C86.7111 39.6571 93.701 32.667 102.323 32.667H109.779ZM213.11 0C219.124 0 224 4.87498 224 10.8887V13.5713C224 18.1038 220.325 21.7782 215.793 21.7783C211.26 21.7783 207.586 25.4527 207.586 29.9854V82.3887C207.586 91.011 200.596 98.0009 191.974 98.001H190.37C181.748 98.0008 174.758 91.011 174.758 82.3887V37.3906C174.758 28.7682 167.768 21.7783 159.146 21.7783H97.6006C91.5867 21.7783 86.7109 16.9026 86.7109 10.8887C86.7112 4.87498 91.5868 0 97.6006 0H213.11Z"
        fill="currentColor"
      />
    </svg>
  )
}

/**
 * The wordmark as the way home, for the rail and the phone bar: both put the
 * logo in a 40px box, and this fills it. No hover: Nathan wants the mark to
 * stay as drawn under the pointer. It keeps the library's focus ring, on
 * `rounded-lg` like the nav items beside it, so a keyboard user can still see
 * where they are.
 */
export function HomeLogo() {
  return (
    <a
      href={`#${home.path}`}
      aria-label="Yet Project home"
      className={cn(
        'flex size-10 items-center justify-center rounded-lg text-nav-content-primary',
        focusRing,
      )}
    >
      <Logo />
    </a>
  )
}
