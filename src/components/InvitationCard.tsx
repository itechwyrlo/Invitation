import { useState } from 'react'
import { motion } from 'framer-motion'
import { CatIllustration } from './CatIllustration'
import styles from './InvitationCard.module.css'

interface InvitationCardProps {
  onAccept: () => void
}

export function InvitationCard({ onAccept }: InvitationCardProps) {
  const [showMore, setShowMore] = useState(false)

  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <CatIllustration />
      <h1 className={styles.heading}>Hey AU, are you free later? 👀</h1>
      <p className={styles.message}>
        I was thinking... maybe we could go jogging together? Or simply hang out after?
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
