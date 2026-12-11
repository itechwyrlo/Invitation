const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

export function isPastDate(date: Date, today: Date = new Date()): boolean {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  return d.getTime() < t.getTime()
}

export function formatDateDisplay(date: Date): string {
  const weekday = WEEKDAYS[date.getDay()]
  const month = MONTHS[date.getMonth()]
  return `${weekday}, ${month} ${date.getDate()}`
}

export function formatTimeDisplay(time: string): string {
  const [hoursStr, minutesStr] = time.split(':')
  const hours24 = Number(hoursStr)
  const period = hours24 >= 12 ? 'PM' : 'AM'
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12
  return `${hours12}:${minutesStr} ${period}`
}
