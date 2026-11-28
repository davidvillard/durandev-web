export const MASCOT_EVENT = 'mascot:say'

export type MascotMood = 'happy' | 'warn'
export type MascotMessage = { text: string; mood?: MascotMood; target?: Element | null }

/** Makes the mascot say something from anywhere on the page, optionally pointing at an element. */
export function mascotSay(text: string, options: { mood?: MascotMood; target?: Element | null } = {}) {
  window.dispatchEvent(new CustomEvent<MascotMessage>(MASCOT_EVENT, { detail: { text, ...options } }))
}
