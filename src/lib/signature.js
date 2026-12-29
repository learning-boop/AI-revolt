// Rules for a signature. Browser code uses this now; the server must run the same checks.
import { findCountry } from './countries.js'

export const LIMITS = { name: 80, email: 254 }

export function validateSignature(s) {
  const errors = {}
  const name = s.name.trim()
  if (!name) errors.name = 'Enter your full name.'
  else if (name.length < 2) errors.name = 'Your name looks too short.'
  const email = s.email.trim()
  if (!email) errors.email = 'Enter your email address.'
  else if (email.length > LIMITS.email || !/^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(email)) errors.email = 'Enter an email like name@example.com.'
  if (!s.country.trim()) errors.country = 'Choose your country.'
  else if (!findCountry(s.country)) errors.country = 'Choose a country from the list.'
  if (!s.consent) errors.consent = 'Tick this box so we may record your support.'
  return errors
}

// The address of the signing service. Empty until a database is connected.
export const SIGN_ENDPOINT = import.meta.env.VITE_SIGN_ENDPOINT ?? ''

const MESSAGES = {
  429: 'Too many attempts from this connection. Please wait a few minutes and try again.',
  400: 'Something in the form was not accepted. Please check your details.',
}

// Resolves to 'signed' or 'duplicate'; throws an Error with a message fit to show.
export async function sendSignature(data) {
  let res
  try {
    res = await fetch(SIGN_ENDPOINT, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), signal: AbortSignal.timeout(20000),
    })
  } catch {
    throw new Error('We could not reach the server. Check your connection and try again. Your details are still here.')
  }
  if (res.status === 409) return 'duplicate'
  if (!res.ok) throw new Error(MESSAGES[res.status] ?? 'Signing did not work just now. Please try again in a minute.')
  return 'signed'
}

// The real number of signatures, or null when it is unknown.
export async function fetchCount() {
  if (!SIGN_ENDPOINT) return null
  try {
    const { count } = await (await fetch(SIGN_ENDPOINT)).json()
    return Number.isInteger(count) ? count : null
  } catch {
    return null
  }
}
