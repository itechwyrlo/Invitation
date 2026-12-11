import { useState } from 'react'
import type { ScheduleData } from '../types/invitation'
import { SchedulePicker } from '../components/SchedulePicker'
import { isPastDate } from '../utils/date'
import styles from './SchedulePage.module.css'

interface SchedulePageProps {
  initialData: ScheduleData
  onContinue: (data: ScheduleData) => void
  onBack: (data: ScheduleData) => void
}

export function SchedulePage({ initialData, onContinue, onBack }: SchedulePageProps) {
  const [data, setData] = useState<ScheduleData>(initialData)

  const hasValidDate = data.date !== null && !Number.isNaN(data.date.getTime()) && !isPastDate(data.date)
  const isValid = hasValidDate && Boolean(data.time) && data.activities.length > 0

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.heading}>Okay, let's make it happen! ✨</h1>
        <SchedulePicker value={data} onChange={setData} />
        <div className={styles.actions}>
          <button type="button" className={styles.backButton} onClick={() => onBack(data)}>
            ← Back
          </button>
          <button
            type="button"
            className={styles.continueButton}
            disabled={!isValid}
            onClick={() => onContinue(data)}
          >
            Continue 💚
          </button>
        </div>
      </div>
    </div>
  )
}
