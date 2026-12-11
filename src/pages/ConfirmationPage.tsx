import { Confetti } from '../components/Confetti'
import joggingVideo from '../assets/jogging.mp4'
import agreeGif from '../assets/agree.gif'
import styles from './ConfirmationPage.module.css'

interface ConfirmationPageProps {
  onRestart: () => void
}

export function ConfirmationPage({ onRestart }: ConfirmationPageProps) {
  return (
    <div className={styles.page}>
      <Confetti />
      <div className={styles.card}>
        <img className={styles.sticker} src={agreeGif} alt="A happy cat covering its face" />
        <h1>Yay! It's a plan! 🎉</h1>
        <p className={styles.message}>
          I'm so excited for this — I've missed you so much and I can't wait to see you again! 🥺❤️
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
            onClick={onRestart}
          >
            Restart
          </button>
        </div>
      </div>
    </div>
  )
}
