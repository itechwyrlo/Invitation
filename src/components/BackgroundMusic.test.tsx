import { render, screen, waitFor } from '@testing-library/react'
import { BackgroundMusic } from './BackgroundMusic'

afterEach(() => {
  vi.restoreAllMocks()
})

test('renders the local music asset set up to loop, with a button offering to mute', () => {
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()

  render(<BackgroundMusic />)
  const media = screen.getByTestId('background-music') as HTMLVideoElement

  expect(media.loop).toBe(true)
  expect(screen.getByRole('button', { name: /^mute music$/i })).toBeInTheDocument()
})

test('plays immediately if the page has already finished loading', () => {
  Object.defineProperty(document, 'readyState', { value: 'complete', configurable: true })
  const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()

  render(<BackgroundMusic />)

  expect(play).toHaveBeenCalledTimes(1)
})

test('waits for the page load event before playing, if resources are still loading', () => {
  Object.defineProperty(document, 'readyState', { value: 'loading', configurable: true })
  const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()

  render(<BackgroundMusic />)
  expect(play).not.toHaveBeenCalled()

  window.dispatchEvent(new Event('load'))
  expect(play).toHaveBeenCalledTimes(1)
})

test('falls back to muted playback when the browser blocks unmuted autoplay, so it actually plays', async () => {
  Object.defineProperty(document, 'readyState', { value: 'complete', configurable: true })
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
