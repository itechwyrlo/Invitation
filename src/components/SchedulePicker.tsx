import type { ScheduleData } from '../types/invitation'
import joggingPhoto from '../assets/jogging.jpg'
import peekGif from '../assets/peek.gif'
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
  return (
    <div>
      <div className={styles.timeSection}>
        <img
          className={styles.peek}
          src={peekGif}
          alt="A happy mochi cat peeking, waiting for you to pick a time"
        />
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
        <div className={styles.activityConfirm} data-testid="activity-plan">
          <img className={styles.photo} src={joggingPhoto} alt="A photo of us" />
        </div>
      </div>
    </div>
  )
}
