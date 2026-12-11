import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true }))
})

afterEach(() => {
  vi.unstubAllGlobals()
})

test('full flow: accept, schedule, review, confirm, then restart resets state', async () => {
  render(<App />)
  await userEvent.click(screen.getByRole('button', { name: /yes! let's go/i }))

  await userEvent.click(screen.getByRole('button', { name: /^6:00 pm$/i }))
  await userEvent.click(screen.getByRole('button', { name: /continue/i }))

  expect(screen.getByText(/jogging/i)).toBeInTheDocument() // review screen
  await userEvent.click(screen.getByRole('button', { name: /looks good/i }))

  expect(screen.getByText("Yay! It's a plan! 🎉")).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: /restart/i }))

  expect(screen.getByText('Hey AU, are you free later? 👀')).toBeInTheDocument()
})

test('"Change schedule" from review preserves previously entered data', async () => {
  render(<App />)
  await userEvent.click(screen.getByRole('button', { name: /yes! let's go/i }))
  await userEvent.click(screen.getByRole('button', { name: /^6:00 pm$/i }))
  await userEvent.click(screen.getByRole('button', { name: /continue/i }))
  await userEvent.click(screen.getByRole('button', { name: /change schedule/i }))

  expect(screen.getByRole('button', { name: /^6:00 pm$/i })).toHaveAttribute('aria-pressed', 'true')
})

test('"Back" from the schedule screen preserves previously entered data', async () => {
  render(<App />)
  await userEvent.click(screen.getByRole('button', { name: /yes! let's go/i }))
  await userEvent.click(screen.getByRole('button', { name: /^6:00 pm$/i }))
  await userEvent.click(screen.getByRole('button', { name: /back/i }))
  await userEvent.click(screen.getByRole('button', { name: /yes! let's go/i }))

  expect(screen.getByRole('button', { name: /^6:00 pm$/i })).toHaveAttribute('aria-pressed', 'true')
})

test('restart fully resets schedule data, not just the step', async () => {
  render(<App />)
  await userEvent.click(screen.getByRole('button', { name: /yes! let's go/i }))
  await userEvent.click(screen.getByRole('button', { name: /^6:00 pm$/i }))
  await userEvent.click(screen.getByRole('button', { name: /continue/i }))
  await userEvent.click(screen.getByRole('button', { name: /looks good/i }))
  await userEvent.click(screen.getByRole('button', { name: /restart/i }))

  await userEvent.click(screen.getByRole('button', { name: /yes! let's go/i }))
  expect(screen.getByRole('button', { name: /^6:00 pm$/i })).toHaveAttribute('aria-pressed', 'false')
  expect(screen.getByRole('button', { name: /continue/i })).toBeDisabled()
})

test('confirming "Looks good!" sends a time-selected notification', async () => {
  render(<App />)
  await userEvent.click(screen.getByRole('button', { name: /yes! let's go/i }))
  await userEvent.click(screen.getByRole('button', { name: /^6:00 pm$/i }))
  await userEvent.click(screen.getByRole('button', { name: /continue/i }))
  await userEvent.click(screen.getByRole('button', { name: /looks good/i }))

  expect(fetch).toHaveBeenCalledTimes(1)
  const [, options] = (fetch as ReturnType<typeof vi.fn>).mock.calls[0]
  const body = JSON.parse(options.body)
  expect(body.message).toContain('6:00 PM')
})

test('declining the invitation can still lead back to agreeing and scheduling', async () => {
  render(<App />)
  await userEvent.click(screen.getByRole('button', { name: /^no/i }))
  expect(screen.getByText(/aww, okay/i)).toBeInTheDocument()

  await userEvent.click(screen.getByRole('button', { name: /wait, let's go/i }))
  expect(screen.getByText('Jogging us later? 🏃')).toBeInTheDocument()
})
