import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BackgroundMusic } from './BackgroundMusic'

afterEach(() => {
  document.querySelectorAll('script[src="https://www.youtube.com/iframe_api"]').forEach((el) => el.remove())
  window.onYouTubeIframeAPIReady = undefined
  window.YT = undefined
})

test('loads the YouTube iframe API script once', () => {
  render(<BackgroundMusic />)
  const scripts = document.querySelectorAll('script[src="https://www.youtube.com/iframe_api"]')
  expect(scripts.length).toBe(1)
})

test('renders a hidden player mount point', () => {
  render(<BackgroundMusic />)
  expect(document.getElementById('background-music-player')).toBeInTheDocument()
})

test('starts muted (so autoplay actually runs), with a button offering to unmute', () => {
  render(<BackgroundMusic />)
  expect(screen.getByRole('button', { name: /unmute music/i })).toBeInTheDocument()
})

test('toggling the button flips the accessible label without crashing before the player loads', async () => {
  render(<BackgroundMusic />)
  await userEvent.click(screen.getByRole('button', { name: /unmute music/i }))
  expect(screen.getByRole('button', { name: /^mute music$/i })).toBeInTheDocument()
})
