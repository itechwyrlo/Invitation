import type { ScheduleData } from '../types/invitation'
import { formatTimeDisplay } from './date'

export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mdezekjo'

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
