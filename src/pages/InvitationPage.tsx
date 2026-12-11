import { InvitationCard } from '../components/InvitationCard'
import styles from './InvitationPage.module.css'

interface InvitationPageProps {
  onAccept: () => void
}

export function InvitationPage({ onAccept }: InvitationPageProps) {
  return (
    <div className={styles.page}>
      <InvitationCard onAccept={onAccept} />
    </div>
  )
}
