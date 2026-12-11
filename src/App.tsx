import { useState } from 'react'
import type { InvitationStep, ScheduleData } from './types/invitation'
import { FloatingHearts } from './components/FloatingHearts'
import { BackgroundMusic } from './components/BackgroundMusic'
import { ProgressIndicator } from './components/ProgressIndicator'
import { InvitationPage } from './pages/InvitationPage'
import { SchedulePage } from './pages/SchedulePage'
import { ReviewPage } from './pages/ReviewPage'
import { ConfirmationPage } from './pages/ConfirmationPage'
import { notifyTimeSelected } from './utils/notify'

const EMPTY_SCHEDULE: ScheduleData = { time: null, activities: ['jogging'] }

function App() {
  const [step, setStep] = useState<InvitationStep>('invite')
  const [scheduleData, setScheduleData] = useState<ScheduleData>(EMPTY_SCHEDULE)

  return (
    <>
      <FloatingHearts />
      <BackgroundMusic />
      {step !== 'invite' && <ProgressIndicator currentStep={step} />}
      {step === 'invite' && <InvitationPage onAccept={() => setStep('schedule')} />}
      {step === 'schedule' && (
        <SchedulePage
          initialData={scheduleData}
          onContinue={(data) => {
            setScheduleData(data)
            setStep('review')
          }}
          onBack={(data) => {
            setScheduleData(data)
            setStep('invite')
          }}
        />
      )}
      {step === 'review' && (
        <ReviewPage
          data={scheduleData}
          onConfirm={() => {
            notifyTimeSelected(scheduleData)
            setStep('confirmation')
          }}
          onChangeSchedule={() => setStep('schedule')}
        />
      )}
      {step === 'confirmation' && (
        <ConfirmationPage
          onRestart={() => {
            setStep('invite')
            setScheduleData(EMPTY_SCHEDULE)
          }}
        />
      )}
    </>
  )
}

export default App
