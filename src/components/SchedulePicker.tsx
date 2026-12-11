import { ACTIVITIES, type ScheduleData } from '../types/invitation'
import { ActivityCard } from './ActivityCard'
import styles from './SchedulePicker.module.css'

const SUGGESTED_TIMES: { label: string; value: string }[] = [
  { label: '9:00 AM', value: '09:00' },
  { label: '3:00 PM', value: '15:00' },
  { label: '6:00 PM', value: '18:00' },
]

function toLocalIsoDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

interface SchedulePickerProps {
  value: ScheduleData
  onChange: (data: ScheduleData) => void
}

export function SchedulePicker({ value, onChange }: SchedulePickerProps) {
  const todayIso = toLocalIsoDate(new Date())

  function toggleActivity(id: ScheduleData['activities'][number]) {
    const activities = value.activities.includes(id)
      ? value.activities.filter((a) => a !== id)
      : [...value.activities, id]
    onChange({ ...value, activities })
  }

  return (
    <div>
      <div className={styles.section}>
        <label className={styles.label} htmlFor="preferred-date">
          Preferred date
        </label>
        <input
          id="preferred-date"
          type="date"
          className={styles.dateInput}
          min={todayIso}
          value={value.date ? toLocalIsoDate(value.date) : ''}
          onChange={(e) => {
            if (!e.target.value) {
              onChange({ ...value, date: null })
              return
            }
            const [year, month, day] = e.target.value.split('-').map(Number)
            onChange({ ...value, date: new Date(year, month - 1, day) })
          }}
        />
      </div>

      <div className={styles.section}>
        <span className={styles.label}>Preferred time</span>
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
        <span className={styles.label}>What should we do?</span>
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
