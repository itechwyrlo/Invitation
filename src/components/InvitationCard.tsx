import { useState } from 'react'
import { motion } from 'framer-motion'
import askingGif from '../assets/asking.gif'
import declineGif from '../assets/decline.gif'
import styles from './InvitationCard.module.css'

interface InvitationCardProps {
  onAccept: () => void
}

export function InvitationCard({ onAccept }: InvitationCardProps) {
  const [showMore, setShowMore] = useState(false)
  const [declined, setDeclined] = useState(false)

  if (declined) {
    return (
      <motion.div
        className={styles.card}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <img className={styles.sticker} src={declineGif} alt="A sad panda saying no no no" />
        <h1 className={styles.heading}>Aww, okay... 🥲</h1>
        <p className={styles.message}>No pressure at all! But the offer still stands, just in case.</p>
        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.button} ${styles.primary}`}
            onClick={onAccept}
          >
            Wait, let's go! 💚
          </button>
          <button
            type="button"
            className={`${styles.button} ${styles.secondary}`}
            onClick={() => setDeclined(false)}
          >
            ← Back
          </button>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <img className={styles.sticker} src={askingGif} alt="A shy cat fidgeting its paws" />
      <h1 className={styles.heading}>Hey AU, are you free later? 👀</h1>
      <p className={styles.message}>
        I was thinking... maybe we could go jogging together later? 🏃
      </p>
      <div className={styles.actions}>
        <button type="button" className={`${styles.button} ${styles.primary}`} onClick={onAccept}>
          YES! Let's go! 💚
        </button>
        <button
          type="button"
          className={`${styles.button} ${styles.secondary}`}
          onClick={() => setShowMore(true)}
        >
          Hmm, tell me more 👀
        </button>
        <button
          type="button"
          className={`${styles.button} ${styles.decline}`}
          onClick={() => setDeclined(true)}
        >
          No 🥺
        </button>
      </div>
      {showMore && (
        <motion.p
          className={styles.extraMessage}
          data-testid="extra-message"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.3 }}
        >
          Okay okay, here's the full pitch: a little fresh air, a little chatting, and
          maybe something tasty afterward. No pressure — just you, me, and good vibes. 😊
        </motion.p>
      )}
    </motion.div>
  )
}
