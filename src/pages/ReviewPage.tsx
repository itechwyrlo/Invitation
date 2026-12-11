import type { ScheduleData } from '../types/invitation'
import { PlanSummary } from '../components/PlanSummary'
import styles from './ReviewPage.module.css'

interface ReviewPageProps {
  data: ScheduleData
  onConfirm: () => void
  onChangeSchedule: () => void
}

export function ReviewPage({ data, onConfirm, onChangeSchedule }: ReviewPageProps) {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <PlanSummary data={data} />
        <div className={styles.actions}>
          <button type="button" className={`${styles.button} ${styles.primary}`} onClick={onConfirm}>
            Looks good!
          </button>
          <button
            type="button"
            className={`${styles.button} ${styles.secondary}`}
            onClick={onChangeSchedule}
          >
            Change schedule
          </button>
        </div>
      </div>
    </div>
  )
}
