import { render, screen, within, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SchedulePage } from './SchedulePage'
import type { ScheduleData } from '../types/invitation'

function toLocalIso(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

afterEach(() => {
  vi.useRealTimers()
})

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

test('the date input min is based on the local date, not UTC', async () => {
  // 2:00 AM local time in a UTC+8 zone is still the previous day in UTC,
  // so a UTC-based min would be wrong here.
  vi.useFakeTimers()
  vi.setSystemTime(new Date(2026, 0, 1, 2, 0, 0))
  render(<SchedulePage initialData={empty} onContinue={() => {}} onBack={() => {}} />)
  const dateInput = screen.getByLabelText(/preferred date/i) as HTMLInputElement
  expect(dateInput.min).toBe('2026-01-01')
  vi.useRealTimers()
})

test('clearing the date after a valid state disables Continue again and does not pass an invalid date', async () => {
  const onContinue = vi.fn()
  render(<SchedulePage initialData={empty} onContinue={onContinue} onBack={() => {}} />)
  await userEvent.click(screen.getByRole('button', { name: /jogging/i }))
  await userEvent.click(screen.getByRole('button', { name: /^3:00 pm$/i }))
  const dateInput = screen.getByLabelText(/preferred date/i)
  await userEvent.type(dateInput, '2026-12-20')
  const continueBtn = screen.getByRole('button', { name: /continue/i })
  expect(continueBtn).toBeEnabled()

  fireEvent.change(dateInput, { target: { value: '' } })
  expect(continueBtn).toBeDisabled()

  await userEvent.click(continueBtn)
  expect(onContinue).not.toHaveBeenCalled()
})

test('typing a past date does not enable Continue', async () => {
  render(<SchedulePage initialData={empty} onContinue={() => {}} onBack={() => {}} />)
  await userEvent.click(screen.getByRole('button', { name: /jogging/i }))
  await userEvent.click(screen.getByRole('button', { name: /^3:00 pm$/i }))
  const dateInput = screen.getByLabelText(/preferred date/i)
  fireEvent.change(dateInput, { target: { value: toLocalIso(new Date(2020, 0, 1)) } })
  expect(screen.getByRole('button', { name: /continue/i })).toBeDisabled()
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
