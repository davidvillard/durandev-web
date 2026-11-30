const ENDPOINT = 'https://api.web3forms.com/submit'

// How each funnel answer is titled in the email David receives.
const LABELS: Record<string, string> = { necesidad: 'Qué necesita', plazo: 'Para cuándo', zona: 'Dónde está' }

export type Lead = { name: string; email: string; answers: Record<string, string> }

/**
 * Sends a contact to David's inbox through Web3Forms. Its free plan only accepts submissions from
 * the browser, and the access key is meant to be public. Throws when the contact could not be sent.
 */
export async function sendLead({ name, email, answers }: Lead) {
  const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY
  if (!key) {
    // Without a key a local build still lets you walk the whole form; production never fakes a send.
    if (process.env.NODE_ENV !== 'production') return void console.info('[lead]', { name, email, answers })
    throw new Error('not_configured')
  }

  const fields = Object.fromEntries(Object.entries(answers).map(([key, value]) => [LABELS[key] ?? key, value]))
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: key,
      subject: `Nuevo contacto desde la web: ${name}`,
      from_name: 'durandev',
      name,
      email,
      ...fields,
      'Acepta la privacidad': 'Sí',
    }),
  })
  const data = await res.json().catch(() => null)
  if (!res.ok || !data?.success) throw new Error(data?.body?.message ?? data?.message ?? `HTTP ${res.status}`)
}
