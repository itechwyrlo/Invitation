import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ReviewPage } from './ReviewPage'
import type { ScheduleData } from '../types/invitation'

const filled: ScheduleData = {
  date: new Date(2026, 11, 20),
  time: '15:00',
  activities: ['jogging', 'coffee'],
  message: 'Bring snacks!',
}

test('renders the formatted date, time, activity labels, and message', () => {
  render(<ReviewPage data={filled} onConfirm={() => {}} onChangeSchedule={() => {}} />)
  expect(screen.getByText('Sun, Dec 20')).toBeInTheDocument()
  expect(screen.getByText('3:00 PM')).toBeInTheDocument()
  expect(screen.getByText(/jogging/i)).toBeInTheDocument()
  expect(screen.getByText(/coffee afterward/i)).toBeInTheDocument()
  expect(screen.getByText('Bring snacks!')).toBeInTheDocument()
})

test('"Looks good!" calls onConfirm', async () => {
  const onConfirm = vi.fn()
  render(<ReviewPage data={filled} onConfirm={onConfirm} onChangeSchedule={() => {}} />)
  await userEvent.click(screen.getByRole('button', { name: /looks good/i }))
  expect(onConfirm).toHaveBeenCalledTimes(1)
})

test('"Change schedule" calls onChangeSchedule', async () => {
  const onChangeSchedule = vi.fn()
  render(<ReviewPage data={filled} onConfirm={() => {}} onChangeSchedule={onChangeSchedule} />)
  await userEvent.click(screen.getByRole('button', { name: /change schedule/i }))
  expect(onChangeSchedule).toHaveBeenCalledTimes(1)
})
