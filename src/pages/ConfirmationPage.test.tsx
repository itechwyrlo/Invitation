import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ConfirmationPage } from './ConfirmationPage'

test('renders the celebratory heading and supporting message', () => {
  render(<ConfirmationPage onRestart={() => {}} />)
  expect(screen.getByText("Yay! It's a plan! 🎉")).toBeInTheDocument()
  expect(screen.getByText(/i've missed you/i)).toBeInTheDocument()
})

test('renders the looped, muted jogging video', () => {
  render(<ConfirmationPage onRestart={() => {}} />)
  const video = screen.getByTestId('jogging-video') as HTMLVideoElement
  expect(video).toHaveAttribute('loop')
  expect(video.muted).toBe(true)
  expect(video.autoplay).toBe(true)
})

test('there is no "Copy plan" button', () => {
  render(<ConfirmationPage onRestart={() => {}} />)
  expect(screen.queryByRole('button', { name: /copy/i })).not.toBeInTheDocument()
})

test('restart button calls onRestart', async () => {
  const onRestart = vi.fn()
  render(<ConfirmationPage onRestart={onRestart} />)
  await userEvent.click(screen.getByRole('button', { name: /restart/i }))
  expect(onRestart).toHaveBeenCalledTimes(1)
})
