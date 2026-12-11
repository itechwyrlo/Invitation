import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SchedulePage } from './SchedulePage'
import type { ScheduleData } from '../types/invitation'

const empty: ScheduleData = { time: null, activities: [], message: '' }

test('Continue is disabled until a time and an activity are chosen', async () => {
  const onContinue = vi.fn()
  render(<SchedulePage initialData={empty} onContinue={onContinue} onBack={() => {}} />)
  const continueBtn = screen.getByRole('button', { name: /continue/i })
  expect(continueBtn).toBeDisabled()

  await userEvent.click(screen.getByRole('button', { name: /jogging/i }))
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

test('deselecting the only chosen activity disables Continue again', async () => {
  render(<SchedulePage initialData={empty} onContinue={() => {}} onBack={() => {}} />)
  const jog = screen.getByRole('button', { name: /jogging/i })
  await userEvent.click(jog)
  await userEvent.click(screen.getByRole('button', { name: /^5:00 pm$/i }))
  expect(screen.getByRole('button', { name: /continue/i })).toBeEnabled()

  await userEvent.click(jog) // deselect
  expect(screen.getByRole('button', { name: /continue/i })).toBeDisabled()
})

test('multiple activities can be selected at once', async () => {
  render(<SchedulePage initialData={empty} onContinue={() => {}} onBack={() => {}} />)
  await userEvent.click(screen.getByRole('button', { name: /jogging/i }))
  await userEvent.click(screen.getByRole('button', { name: /coffee afterward/i }))
  expect(screen.getByRole('button', { name: /jogging/i })).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getByRole('button', { name: /coffee afterward/i })).toHaveAttribute('aria-pressed', 'true')
})

test('the Jogging card shows the personal photo thumbnail, others do not', () => {
  render(<SchedulePage initialData={empty} onContinue={() => {}} onBack={() => {}} />)
  const joggingCard = screen.getByRole('button', { name: /jogging/i })
  expect(within(joggingCard).getByAltText(/jogging memory/i)).toBeInTheDocument()
  const walkingCard = screen.getByRole('button', { name: /walking/i })
  expect(within(walkingCard).queryByRole('img')).not.toBeInTheDocument()
})

test('submitting calls onContinue with the selected data', async () => {
  const onContinue = vi.fn()
  render(<SchedulePage initialData={empty} onContinue={onContinue} onBack={() => {}} />)
  await userEvent.click(screen.getByRole('button', { name: /jogging/i }))
  await userEvent.click(screen.getByRole('button', { name: /^5:00 pm$/i }))
  await userEvent.click(screen.getByRole('button', { name: /continue/i }))
  expect(onContinue).toHaveBeenCalledWith(
    expect.objectContaining({ activities: ['jogging'], time: '17:00' })
  )
})
