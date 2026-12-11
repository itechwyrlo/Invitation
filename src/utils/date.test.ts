import { formatTimeDisplay } from './date'

test('formatTimeDisplay converts 24h to 12h with AM/PM', () => {
  expect(formatTimeDisplay('15:30')).toBe('3:30 PM')
  expect(formatTimeDisplay('09:00')).toBe('9:00 AM')
})
