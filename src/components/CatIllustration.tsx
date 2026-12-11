import { motion } from 'framer-motion'
import styles from './CatIllustration.module.css'

interface CatIllustrationProps {
  className?: string
}

export function CatIllustration({ className }: CatIllustrationProps) {
  return (
    <motion.svg
      viewBox="0 0 200 240"
      className={className ? `${styles.cat} ${className}` : styles.cat}
      role="img"
      aria-label="A cute cartoon cat making a heart shape with its paws"
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* ears */}
      <path
        d="M50,48 L34,6 L76,32 Z"
        fill="#FFDAB9"
        stroke="var(--color-text)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M150,48 L166,6 L124,32 Z"
        fill="#FFDAB9"
        stroke="var(--color-text)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M52,38 L42,16 L66,30 Z" fill="var(--color-primary)" opacity="0.4" />
      <path d="M148,38 L158,16 L134,30 Z" fill="var(--color-primary)" opacity="0.4" />

      {/* head */}
      <circle cx="100" cy="90" r="70" fill="#FFDAB9" stroke="var(--color-text)" strokeWidth="4" />

      {/* blush */}
      <ellipse cx="62" cy="110" rx="12" ry="7" fill="var(--color-primary)" opacity="0.5" />
      <ellipse cx="138" cy="110" rx="12" ry="7" fill="var(--color-primary)" opacity="0.5" />

      {/* closed happy eyes */}
      <path
        d="M68,88 Q80,76 92,88"
        fill="none"
        stroke="var(--color-text)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M108,88 Q120,76 132,88"
        fill="none"
        stroke="var(--color-text)"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* nose + mouth */}
      <path d="M96,104 L104,104 L100,110 Z" fill="var(--color-primary-deep)" />
      <path
        d="M100,110 Q100,116 92,118 M100,110 Q100,116 108,118"
        fill="none"
        stroke="var(--color-text)"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* whiskers */}
      <path
        d="M30,100 L58,104 M30,112 L58,110 M170,100 L142,104 M170,112 L142,110"
        stroke="var(--color-text)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.5"
      />

      {/* paws forming a heart */}
      <ellipse cx="68" cy="192" rx="24" ry="20" fill="#FFDAB9" stroke="var(--color-text)" strokeWidth="4" />
      <ellipse cx="132" cy="192" rx="24" ry="20" fill="#FFDAB9" stroke="var(--color-text)" strokeWidth="4" />
      <path
        d="M100,210 C100,210 76,192 76,174 C76,160 90,154 100,166 C110,154 124,160 124,174 C124,192 100,210 100,210 Z"
        fill="var(--color-primary-deep)"
        stroke="var(--color-text)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </motion.svg>
  )
}
