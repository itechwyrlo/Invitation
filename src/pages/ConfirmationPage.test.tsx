import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ConfirmationPage, buildShareText } from './ConfirmationPage'
import type { ScheduleData } from '../types/invitation'

const filled: ScheduleData = {
  date: new Date(2026, 11, 20),
  time: '15:00',
  activities: ['jogging'],
  message: '',
}

test('buildShareText includes the formatted date, time, and activities', () => {
  const text = buildShareText(filled)
  expect(text).toContain('Sun, Dec 20')
  expect(text).toContain('3:00 PM')
  expect(text).toContain('Jogging')
})

test('renders the celebratory heading and supporting message', () => {
  render(<ConfirmationPage data={filled} onRestart={() => {}} />)
  expect(screen.getByText("Yay! It's a plan! 🎉")).toBeInTheDocument()
  expect(screen.getByText(/don't forget your running shoes/i)).toBeInTheDocument()
})

test('renders the looped, muted jogging video', () => {
  render(<ConfirmationPage data={filled} onRestart={() => {}} />)
  const video = screen.getByTestId('jogging-video') as HTMLVideoElement
  expect(video).toHaveAttribute('loop')
  expect(video.muted).toBe(true)
  expect(video.autoplay).toBe(true)
})

test('copy button writes the share text to the clipboard', async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  Object.assign(navigator, { clipboard: { writeText } })
  render(<ConfirmationPage data={filled} onRestart={() => {}} />)
  await userEvent.click(screen.getByRole('button', { name: /copy/i }))
  expect(writeText).toHaveBeenCalledWith(buildShareText(filled))
})

test('copy button shows a confirmation after a successful copy', async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  Object.assign(navigator, { clipboard: { writeText } })
  render(<ConfirmationPage data={filled} onRestart={() => {}} />)
  await userEvent.click(screen.getByRole('button', { name: /copy/i }))
  expect(await screen.findByRole('button', { name: /copied/i })).toBeInTheDocument()
})

test('copy button falls back without crashing when the Clipboard API is unavailable', async () => {
  Object.assign(navigator, { clipboard: undefined })
  render(<ConfirmationPage data={filled} onRestart={() => {}} />)
  await userEvent.click(screen.getByRole('button', { name: /copy/i }))
  const fallback = await screen.findByTestId('copy-fallback')
  expect(fallback.textContent).toContain('Sun, Dec 20')
  expect(fallback.textContent).toContain('Jogging')
})

test('restart button calls onRestart', async () => {
  const onRestart = vi.fn()
  render(<ConfirmationPage data={filled} onRestart={onRestart} />)
  await userEvent.click(screen.getByRole('button', { name: /restart/i }))
  expect(onRestart).toHaveBeenCalledTimes(1)
})
