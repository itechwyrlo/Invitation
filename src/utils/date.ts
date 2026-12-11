export function formatTimeDisplay(time: string): string {
  const [hoursStr, minutesStr] = time.split(':')
  const hours24 = Number(hoursStr)
  const period = hours24 >= 12 ? 'PM' : 'AM'
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12
  return `${hours12}:${minutesStr} ${period}`
}
