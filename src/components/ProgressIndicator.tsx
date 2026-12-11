import type { InvitationStep } from '../types/invitation'
import styles from './ProgressIndicator.module.css'

const STEP_ORDER: InvitationStep[] = ['invite', 'schedule', 'review', 'confirmation']

interface ProgressIndicatorProps {
  currentStep: InvitationStep
}

export function ProgressIndicator({ currentStep }: ProgressIndicatorProps) {
  const currentIndex = STEP_ORDER.indexOf(currentStep)

  return (
    <div className={styles.track}>
      {STEP_ORDER.map((step, index) => {
        const state = index < currentIndex ? 'complete' : index === currentIndex ? 'active' : 'upcoming'
        return (
          <span
            key={step}
            data-testid={`progress-step-${index}`}
            data-state={state}
            className={styles.dot}
          />
        )
      })}
    </div>
  )
}
