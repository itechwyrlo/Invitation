export type ActivityId = 'jogging' | 'walking' | 'coffee' | 'food' | 'hangout'

export interface Activity {
  id: ActivityId
  label: string
  emoji: string
}

export interface ScheduleData {
  date: Date | null
  time: string | null
  activities: ActivityId[]
  message: string
}

export type InvitationStep = 'invite' | 'schedule' | 'review' | 'confirmation'

export const ACTIVITIES: Activity[] = [
  { id: 'jogging', label: 'Jogging', emoji: '🏃' },
  { id: 'walking', label: 'Walking', emoji: '🚶' },
  { id: 'coffee', label: 'Coffee afterward', emoji: '☕' },
  { id: 'food', label: 'Grab something to eat', emoji: '🍜' },
  { id: 'hangout', label: 'Just hang out', emoji: '🌿' },
]
