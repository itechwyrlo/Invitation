import { useMemo } from 'react'
import { motion } from 'framer-motion'
import styles from './Confetti.module.css'

const PIECE_COUNT = 40
const COLORS = ['var(--color-primary)', 'var(--color-accent-yellow)', 'var(--color-surface)']

interface ConfettiPiece {
  id: number
  left: number
  size: number
  delay: number
  duration: number
  rotate: number
  color: string
}

function createPieces(): ConfettiPiece[] {
  return Array.from({ length: PIECE_COUNT }, (_, id) => ({
    id,
    left: Math.random() * 100,
    size: 6 + Math.random() * 8,
    delay: Math.random() * 1.5,
    duration: 2.5 + Math.random() * 2,
    rotate: Math.random() * 360,
    color: COLORS[id % COLORS.length],
  }))
}

interface ConfettiProps {
  active?: boolean
}

export function Confetti({ active = true }: ConfettiProps) {
  const pieces = useMemo(createPieces, [])

  if (!active) return null

  return (
    <div className={styles.layer} aria-hidden="true">
      {pieces.map((piece) => (
        <motion.span
          key={piece.id}
          className={styles.piece}
          style={{
            left: `${piece.left}%`,
            width: piece.size,
            height: piece.size * 0.4,
            background: piece.color,
          }}
          initial={{ y: '-10vh', opacity: 0, rotate: 0 }}
          animate={{ y: '110vh', opacity: [0, 1, 1, 0], rotate: piece.rotate }}
          transition={{ duration: piece.duration, delay: piece.delay, ease: 'easeIn' }}
        />
      ))}
    </div>
  )
}
