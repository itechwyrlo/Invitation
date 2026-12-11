import type { Activity } from '../types/invitation'
import joggingPhoto from '../assets/jogging.jpg'
import styles from './ActivityCard.module.css'

interface ActivityCardProps {
  activity: Activity
  selected: boolean
  onToggle: () => void
}

export function ActivityCard({ activity, selected, onToggle }: ActivityCardProps) {
  return (
    <button
      type="button"
      className={styles.card}
      aria-pressed={selected}
      onClick={onToggle}
    >
      <span className={styles.emoji}>{activity.emoji}</span>
      <span>{activity.label}</span>
      {activity.id === 'jogging' && (
        <img className={styles.thumbnail} src={joggingPhoto} alt="Jogging memory" />
      )}
    </button>
  )
}
