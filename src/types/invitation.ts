export type ActivityId = 'jogging'

export interface Activity {
  id: ActivityId
  label: string
  emoji: string
}

export interface ScheduleData {
  time: string | null
  activities: ActivityId[]
}

export type InvitationStep = 'invite' | 'schedule' | 'review' | 'confirmation'

export const ACTIVITIES: Activity[] = [{ id: 'jogging', label: 'Jogging', emoji: '🏃' }]
