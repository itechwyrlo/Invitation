import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BackgroundMusic } from './BackgroundMusic'

test('renders an iframe that autoplays muted, with a button offering to unmute', () => {
  render(<BackgroundMusic />)
  const iframe = screen.getByTitle('Background music')
  expect(iframe).toHaveAttribute('src', expect.stringContaining('autoplay=1'))
  expect(iframe).toHaveAttribute('src', expect.stringContaining('mute=1'))
  expect(screen.getByRole('button', { name: /unmute music/i })).toBeInTheDocument()
})

test('toggling the button unmutes the embed and flips the accessible label', async () => {
  render(<BackgroundMusic />)
  await userEvent.click(screen.getByRole('button', { name: /unmute music/i }))

  expect(screen.getByTitle('Background music')).toHaveAttribute('src', expect.stringContaining('mute=0'))
  expect(screen.getByRole('button', { name: /^mute music$/i })).toBeInTheDocument()
})

test('toggling the button a second time mutes the embed again', async () => {
  render(<BackgroundMusic />)
  await userEvent.click(screen.getByRole('button', { name: /unmute music/i }))
  await userEvent.click(screen.getByRole('button', { name: /^mute music$/i }))

  expect(screen.getByTitle('Background music')).toHaveAttribute('src', expect.stringContaining('mute=1'))
  expect(screen.getByRole('button', { name: /unmute music/i })).toBeInTheDocument()
})
