import type Lenis from 'lenis'

/** The page's Lenis instance, so overlays can pause smooth scrolling while they are open. */
export const smoothScroll: { lenis: Lenis | null } = { lenis: null }
