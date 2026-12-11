import { ACTIVITIES, type ScheduleData } from '../types/invitation'
import { formatDateDisplay, formatTimeDisplay } from '../utils/date'
import styles from './PlanSummary.module.css'

interface PlanSummaryProps {
  data: ScheduleData
}

export function PlanSummary({ data }: PlanSummaryProps) {
  return (
    <div className={styles.summary}>
      <h1>Here's our little plan! 🥰</h1>
      {data.date && (
        <p className={styles.row}>
          <span>📅</span> <span>{formatDateDisplay(data.date)}</span>
        </p>
      )}
      {data.time && (
        <p className={styles.row}>
          <span>🕒</span> <span>{formatTimeDisplay(data.time)}</span>
        </p>
      )}
      <div className={styles.activities}>
        {data.activities.map((id) => {
          const activity = ACTIVITIES.find((a) => a.id === id)
          if (!activity) return null
          return (
            <span key={id} className={styles.activityChip}>
              {activity.emoji} {activity.label}
            </span>
          )
        })}
      </div>
      {data.message && <p className={styles.message}>{data.message}</p>}
    </div>
  )
}
