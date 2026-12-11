import type { ScheduleData } from '../types/invitation'
import { formatTimeDisplay } from './date'

// Sign up free at https://formspree.io, create a form there, and replace
// this placeholder with the endpoint it gives you (it looks like
// https://formspree.io/f/xxxxxxxx). Until then, sends here will silently
// fail (Formspree returns 404 for an unknown form), without affecting
// the rest of the app.
export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/REPLACE_ME'

export function notifyTimeSelected(data: ScheduleData): void {
  const time = data.time ? formatTimeDisplay(data.time) : 'an unspecified time'

  fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      subject: 'AU picked a time! 🎉',
      message: `AU confirmed jogging today at ${time}.`,
    }),
  }).catch(() => {
    // Best-effort notification; a failed send should never block the UI.
  })
}
