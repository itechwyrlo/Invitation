import { ACTIVITIES, type ScheduleData } from '../types/invitation'
import { ActivityCard } from './ActivityCard'
import styles from './SchedulePicker.module.css'

const SUGGESTED_TIMES: { label: string; value: string }[] = [
  { label: '5:00 PM', value: '17:00' },
  { label: '6:00 PM', value: '18:00' },
]

interface SchedulePickerProps {
  value: ScheduleData
  onChange: (data: ScheduleData) => void
}

export function SchedulePicker({ value, onChange }: SchedulePickerProps) {
  function toggleActivity(id: ScheduleData['activities'][number]) {
    const activities = value.activities.includes(id)
      ? value.activities.filter((a) => a !== id)
      : [...value.activities, id]
    onChange({ ...value, activities })
  }

  return (
    <div>
      <div className={styles.section}>
        <span className={styles.label}>Today, what time? 🕒</span>
        <div className={styles.chips}>
          {SUGGESTED_TIMES.map((slot) => (
            <button
              key={slot.value}
              type="button"
              className={styles.chip}
              aria-pressed={value.time === slot.value}
              onClick={() => onChange({ ...value, time: slot.value })}
            >
              {slot.label}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.section}>
        <span className={styles.label}>Jogging it is! Want to add anything else? 😊</span>
        <div className={styles.activityGrid}>
          {ACTIVITIES.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              selected={value.activities.includes(activity.id)}
              onToggle={() => toggleActivity(activity.id)}
            />
          ))}
        </div>
      </div>
      <div className={styles.section}>
        <label className={styles.label} htmlFor="extra-message">
          Anything else I should know? 😊
        </label>
        <textarea
          id="extra-message"
          className={styles.textarea}
          value={value.message}
          onChange={(e) => onChange({ ...value, message: e.target.value })}
        />
      </div>
    </div>
  )
}
