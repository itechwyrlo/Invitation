import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import styles from './FloatingHearts.module.css'

const HEART_COUNT = 10

interface HeartConfig {
  id: number
  left: number
  size: number
  delay: number
  duration: number
  color: string
}

function createHearts(): HeartConfig[] {
  return Array.from({ length: HEART_COUNT }, (_, id) => ({
    id,
    left: Math.random() * 100,
    size: 14 + Math.random() * 14,
    delay: Math.random() * 6,
    duration: 8 + Math.random() * 6,
    color: id % 5 === 0 ? 'var(--color-accent-yellow)' : 'var(--color-primary)',
  }))
}

export function FloatingHearts() {
  const hearts = useMemo(createHearts, [])

  return (
    <div className={styles.layer} aria-hidden="true">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className={styles.heart}
          style={{ left: `${heart.left}%` }}
          initial={{ y: '10vh', opacity: 0 }}
          animate={{ y: '-120vh', opacity: [0, 1, 1, 0] }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <Heart size={heart.size} color={heart.color} fill={heart.color} />
        </motion.div>
      ))}
    </div>
  )
}
