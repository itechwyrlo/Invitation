import { useState } from 'react'
import { ACTIVITIES, type ScheduleData } from '../types/invitation'
import { formatTimeDisplay } from '../utils/date'
import { Confetti } from '../components/Confetti'
import joggingVideo from '../assets/jogging.mp4'
import agreeGif from '../assets/agree.gif'
import styles from './ConfirmationPage.module.css'

export function buildShareText(data: ScheduleData): string {
  const lines = ['Our plan:', '📅 Today']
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

type CopyState = 'idle' | 'copied' | 'unavailable'

export function ConfirmationPage({ data, onRestart }: ConfirmationPageProps) {
  const [copyState, setCopyState] = useState<CopyState>('idle')
  const shareText = buildShareText(data)

  async function handleCopy() {
    if (!navigator.clipboard) {
      setCopyState('unavailable')
      return
    }
    try {
      await navigator.clipboard.writeText(shareText)
      setCopyState('copied')
    } catch {
      setCopyState('unavailable')
    }
  }

  return (
    <div className={styles.page}>
      <Confetti />
      <div className={styles.card}>
        <img className={styles.sticker} src={agreeGif} alt="A happy cat covering its face" />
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
            onClick={handleCopy}
          >
            {copyState === 'copied' ? 'Copied! ✅' : 'Copy plan'}
          </button>
          {copyState === 'unavailable' && (
            <p className={styles.fallback} data-testid="copy-fallback">
              Couldn't copy automatically — here's the plan:
              <br />
              {shareText}
            </p>
          )}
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
