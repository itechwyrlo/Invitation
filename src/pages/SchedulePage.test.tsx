import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SchedulePage } from './SchedulePage'
import type { ScheduleData } from '../types/invitation'

const empty: ScheduleData = { date: null, time: null, activities: [], message: '' }

test('Continue is disabled until a date, a time, and an activity are chosen', async () => {
  const onContinue = vi.fn()
  render(<SchedulePage initialData={empty} onContinue={onContinue} onBack={() => {}} />)
  const continueBtn = screen.getByRole('button', { name: /continue/i })
  expect(continueBtn).toBeDisabled()

  await userEvent.click(screen.getByRole('button', { name: /jogging/i }))
  expect(continueBtn).toBeDisabled()

  await userEvent.click(screen.getByRole('button', { name: /^3:00 pm$/i }))
  expect(continueBtn).toBeDisabled()

  const dateInput = screen.getByLabelText(/preferred date/i)
  await userEvent.type(dateInput, '2026-12-20')
  expect(continueBtn).toBeEnabled()
})

test('deselecting the only chosen activity disables Continue again', async () => {
  render(<SchedulePage initialData={empty} onContinue={() => {}} onBack={() => {}} />)
  const jog = screen.getByRole('button', { name: /jogging/i })
  await userEvent.click(jog)
  await userEvent.click(screen.getByRole('button', { name: /^3:00 pm$/i }))
  await userEvent.type(screen.getByLabelText(/preferred date/i), '2026-12-20')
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

test('the date input rejects a past date', async () => {
  render(<SchedulePage initialData={empty} onContinue={() => {}} onBack={() => {}} />)
  const dateInput = screen.getByLabelText(/preferred date/i) as HTMLInputElement
  expect(dateInput.min).toBe(new Date().toISOString().slice(0, 10))
})

test('submitting calls onContinue with the selected data', async () => {
  const onContinue = vi.fn()
  render(<SchedulePage initialData={empty} onContinue={onContinue} onBack={() => {}} />)
  await userEvent.click(screen.getByRole('button', { name: /jogging/i }))
  await userEvent.click(screen.getByRole('button', { name: /^3:00 pm$/i }))
  await userEvent.type(screen.getByLabelText(/preferred date/i), '2026-12-20')
  await userEvent.click(screen.getByRole('button', { name: /continue/i }))
  expect(onContinue).toHaveBeenCalledWith(
    expect.objectContaining({ activities: ['jogging'], time: '15:00' })
  )
})
