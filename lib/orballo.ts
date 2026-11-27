export const ORBALLO_EVENT = 'orballo:say'

export type OrballoMood = 'happy' | 'warn'
export type OrballoMessage = { text: string; mood?: OrballoMood; target?: Element | null }

/** Makes the mascot say something from anywhere on the page, optionally pointing at an element. */
export function orballoSay(text: string, options: { mood?: OrballoMood; target?: Element | null } = {}) {
  window.dispatchEvent(new CustomEvent<OrballoMessage>(ORBALLO_EVENT, { detail: { text, ...options } }))
}
