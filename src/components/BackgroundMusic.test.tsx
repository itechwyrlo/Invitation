import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BackgroundMusic } from './BackgroundMusic'

test('renders the local music asset, autoplaying with sound, with a button offering to mute', () => {
  render(<BackgroundMusic />)
  const media = screen.getByTestId('background-music') as HTMLVideoElement

  expect(media.autoplay).toBe(true)
  expect(media.loop).toBe(true)
  expect(media.muted).toBe(false)
  expect(screen.getByRole('button', { name: /^mute music$/i })).toBeInTheDocument()
})

test('toggling the button mutes the media and flips the accessible label', async () => {
  render(<BackgroundMusic />)
  await userEvent.click(screen.getByRole('button', { name: /^mute music$/i }))

  const media = screen.getByTestId('background-music') as HTMLVideoElement
  expect(media.muted).toBe(true)
  expect(screen.getByRole('button', { name: /unmute music/i })).toBeInTheDocument()
})

test('toggling the button a second time unmutes the media again', async () => {
  render(<BackgroundMusic />)
  await userEvent.click(screen.getByRole('button', { name: /^mute music$/i }))
  await userEvent.click(screen.getByRole('button', { name: /unmute music/i }))

  const media = screen.getByTestId('background-music') as HTMLVideoElement
  expect(media.muted).toBe(false)
  expect(screen.getByRole('button', { name: /^mute music$/i })).toBeInTheDocument()
})
