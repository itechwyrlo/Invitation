import { isPastDate, formatDateDisplay, formatTimeDisplay } from './date'

test('isPastDate returns true for yesterday', () => {
  const today = new Date(2026, 11, 11)
  const yesterday = new Date(2026, 11, 10)
  expect(isPastDate(yesterday, today)).toBe(true)
})

test('isPastDate returns false for today', () => {
  const today = new Date(2026, 11, 11)
  expect(isPastDate(new Date(2026, 11, 11), today)).toBe(false)
})

test('isPastDate returns false for a future date', () => {
  const today = new Date(2026, 11, 11)
  expect(isPastDate(new Date(2026, 11, 12), today)).toBe(false)
})

test('formatDateDisplay formats as weekday, month, day', () => {
  expect(formatDateDisplay(new Date(2026, 11, 13))).toBe('Sun, Dec 13')
})

test('formatTimeDisplay converts 24h to 12h with AM/PM', () => {
  expect(formatTimeDisplay('15:30')).toBe('3:30 PM')
  expect(formatTimeDisplay('09:00')).toBe('9:00 AM')
})
