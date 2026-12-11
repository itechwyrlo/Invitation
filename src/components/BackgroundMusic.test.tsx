import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BackgroundMusic } from './BackgroundMusic'

afterEach(() => {
  vi.restoreAllMocks()
})

test('renders the local music asset set up to autoplay, with a button offering to mute', () => {
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()

  render(<BackgroundMusic />)
  const media = screen.getByTestId('background-music') as HTMLVideoElement

  expect(media.autoplay).toBe(true)
  expect(media.loop).toBe(true)
  expect(screen.getByRole('button', { name: /^mute music$/i })).toBeInTheDocument()
})

test('falls back to muted playback when the browser blocks unmuted autoplay', async () => {
  const play = vi
    .spyOn(HTMLMediaElement.prototype, 'play')
    .mockRejectedValueOnce(new Error('NotAllowedError'))
    .mockResolvedValue()

  render(<BackgroundMusic />)

  await waitFor(() => {
    expect(screen.getByRole('button', { name: /unmute music/i })).toBeInTheDocument()
  })
  const media = screen.getByTestId('background-music') as HTMLVideoElement
  expect(media.muted).toBe(true)
  expect(play).toHaveBeenCalledTimes(2)
})

test('toggling the button mutes the media and flips the accessible label', async () => {
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()

  render(<BackgroundMusic />)
  await userEvent.click(screen.getByRole('button', { name: /^mute music$/i }))

  const media = screen.getByTestId('background-music') as HTMLVideoElement
  expect(media.muted).toBe(true)
  expect(screen.getByRole('button', { name: /unmute music/i })).toBeInTheDocument()
})

test('toggling the button a second time unmutes the media again', async () => {
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()

  render(<BackgroundMusic />)
  await userEvent.click(screen.getByRole('button', { name: /^mute music$/i }))
  await userEvent.click(screen.getByRole('button', { name: /unmute music/i }))

  const media = screen.getByTestId('background-music') as HTMLVideoElement
  expect(media.muted).toBe(false)
  expect(screen.getByRole('button', { name: /^mute music$/i })).toBeInTheDocument()
})

test('toggling calls play again, so audio resumes even if it was never actually playing', async () => {
  const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()

  render(<BackgroundMusic />)
  await waitFor(() => expect(play).toHaveBeenCalledTimes(1))
  await userEvent.click(screen.getByRole('button', { name: /^mute music$/i }))

  expect(play).toHaveBeenCalledTimes(2)
})
