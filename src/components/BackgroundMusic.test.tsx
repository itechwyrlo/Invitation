import { render, screen, waitFor } from '@testing-library/react'
import { BackgroundMusic, unmuteBackgroundMusic } from './BackgroundMusic'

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

test('shows a playing indicator only while music is actually audible', async () => {
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()

  render(<BackgroundMusic />)
  expect(screen.getByAltText(/music is playing/i)).toBeInTheDocument()

  unmuteBackgroundMusic()
})

test('hides the playing indicator while muted', async () => {
  Object.defineProperty(document, 'readyState', { value: 'complete', configurable: true })
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockRejectedValueOnce(new Error('NotAllowedError')).mockResolvedValue()

  render(<BackgroundMusic />)

  await waitFor(() => {
    expect(screen.queryByAltText(/music is playing/i)).not.toBeInTheDocument()
  })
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

test('unmuteBackgroundMusic() unmutes the currently mounted player and updates the icon', async () => {
  Object.defineProperty(document, 'readyState', { value: 'complete', configurable: true })
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockRejectedValueOnce(new Error('NotAllowedError')).mockResolvedValue()

  render(<BackgroundMusic />)
  await waitFor(() => {
    expect(screen.getByRole('button', { name: /unmute music/i })).toBeInTheDocument()
  })

  unmuteBackgroundMusic()

  await waitFor(() => {
    expect(screen.getByRole('button', { name: /^mute music$/i })).toBeInTheDocument()
  })
  const media = screen.getByTestId('background-music') as HTMLVideoElement
  expect(media.muted).toBe(false)
})
