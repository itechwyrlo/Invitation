import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SchedulePage } from './SchedulePage'
import type { ScheduleData } from '../types/invitation'

const empty: ScheduleData = { time: null, activities: ['jogging'] }

test('Continue is disabled until a time is chosen', async () => {
  const onContinue = vi.fn()
  render(<SchedulePage initialData={empty} onContinue={onContinue} onBack={() => {}} />)
  const continueBtn = screen.getByRole('button', { name: /continue/i })
  expect(continueBtn).toBeDisabled()

  await userEvent.click(screen.getByRole('button', { name: /^5:00 pm$/i }))
  expect(continueBtn).toBeEnabled()
})

test('only 5pm and 6pm are offered as time options', () => {
  render(<SchedulePage initialData={empty} onContinue={() => {}} onBack={() => {}} />)
  expect(screen.getByRole('button', { name: /^5:00 pm$/i })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /^6:00 pm$/i })).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /^9:00 am$/i })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /^3:00 pm$/i })).not.toBeInTheDocument()
})

test('there is no date picker since the plan is always for today', () => {
  render(<SchedulePage initialData={empty} onContinue={() => {}} onBack={() => {}} />)
  expect(screen.queryByLabelText(/date/i)).not.toBeInTheDocument()
})

test('jogging is not a selectable option', () => {
  render(<SchedulePage initialData={empty} onContinue={() => {}} onBack={() => {}} />)
  expect(screen.getByText('Jogging us later? 🏃')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /jogging|walking|coffee|hang out/i })).not.toBeInTheDocument()
})

test('shows a photo of us alongside the jogging plan', () => {
  render(<SchedulePage initialData={empty} onContinue={() => {}} onBack={() => {}} />)
  expect(within(screen.getByTestId('activity-plan')).getByAltText(/photo of us/i)).toBeInTheDocument()
})

test('there is no "anything else" message field', () => {
  render(<SchedulePage initialData={empty} onContinue={() => {}} onBack={() => {}} />)
  expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
})

test('submitting calls onContinue with the selected time', async () => {
  const onContinue = vi.fn()
  render(<SchedulePage initialData={empty} onContinue={onContinue} onBack={() => {}} />)
  await userEvent.click(screen.getByRole('button', { name: /^5:00 pm$/i }))
  await userEvent.click(screen.getByRole('button', { name: /continue/i }))
  expect(onContinue).toHaveBeenCalledWith(
    expect.objectContaining({ activities: ['jogging'], time: '17:00' })
  )
})
