import { ACTIVITIES, type ScheduleData } from '../types/invitation'
import { formatDateDisplay, formatTimeDisplay } from '../utils/date'
import { Confetti } from '../components/Confetti'
import joggingVideo from '../assets/jogging.mp4'
import styles from './ConfirmationPage.module.css'

export function buildShareText(data: ScheduleData): string {
  const lines = ['Our plan:']
  if (data.date) lines.push(`📅 ${formatDateDisplay(data.date)}`)
  if (data.time) lines.push(`🕒 ${formatTimeDisplay(data.time)}`)
  for (const id of data.activities) {
    const activity = ACTIVITIES.find((a) => a.id === id)
    if (activity) lines.push(`${activity.emoji} ${activity.label}`)
  }
  if (data.message) lines.push(data.message)
  return lines.join('\n')
}

interface ConfirmationPageProps {
  data: ScheduleData
  onRestart: () => void
}

export function ConfirmationPage({ data, onRestart }: ConfirmationPageProps) {
  return (
    <div className={styles.page}>
      <Confetti />
      <div className={styles.card}>
        <h1>Yay! It's a plan! 🎉</h1>
        <p className={styles.message}>
          Looking forward to spending some time with you. Don't forget your running shoes! 👟
        </p>
        <video
          data-testid="jogging-video"
          className={styles.video}
          src={joggingVideo}
          autoPlay
          loop
          muted
          playsInline
        />
        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.button} ${styles.primary}`}
            onClick={() => navigator.clipboard.writeText(buildShareText(data))}
          >
            Copy plan
          </button>
          <button
            type="button"
            className={`${styles.button} ${styles.secondary}`}
            onClick={onRestart}
          >
            Restart
          </button>
        </div>
      </div>
    </div>
  )
}
