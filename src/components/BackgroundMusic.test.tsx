import { render, screen } from '@testing-library/react'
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
