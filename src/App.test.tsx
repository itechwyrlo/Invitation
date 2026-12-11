import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

test('full flow: accept, schedule, review, confirm, then restart resets state', async () => {
  render(<App />)
  await userEvent.click(screen.getByRole('button', { name: /yes! let's go/i }))

  await userEvent.click(screen.getByRole('button', { name: /jogging/i }))
  await userEvent.click(screen.getByRole('button', { name: /^3:00 pm$/i }))
  await userEvent.type(screen.getByLabelText(/preferred date/i), '2026-12-20')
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
  await userEvent.click(screen.getByRole('button', { name: /jogging/i }))
  await userEvent.click(screen.getByRole('button', { name: /^3:00 pm$/i }))
  await userEvent.type(screen.getByLabelText(/preferred date/i), '2026-12-20')
  await userEvent.click(screen.getByRole('button', { name: /continue/i }))
  await userEvent.click(screen.getByRole('button', { name: /change schedule/i }))

  expect(screen.getByLabelText(/preferred date/i)).toHaveValue('2026-12-20')
  expect(screen.getByRole('button', { name: /jogging/i })).toHaveAttribute('aria-pressed', 'true')
})

test('"Back" from the schedule screen preserves previously entered data', async () => {
  render(<App />)
  await userEvent.click(screen.getByRole('button', { name: /yes! let's go/i }))
  await userEvent.click(screen.getByRole('button', { name: /jogging/i }))
  await userEvent.click(screen.getByRole('button', { name: /^3:00 pm$/i }))
  await userEvent.type(screen.getByLabelText(/preferred date/i), '2026-12-20')
  await userEvent.click(screen.getByRole('button', { name: /back/i }))
  await userEvent.click(screen.getByRole('button', { name: /yes! let's go/i }))

  expect(screen.getByLabelText(/preferred date/i)).toHaveValue('2026-12-20')
  expect(screen.getByRole('button', { name: /jogging/i })).toHaveAttribute('aria-pressed', 'true')
})

test('restart fully resets schedule data, not just the step', async () => {
  render(<App />)
  await userEvent.click(screen.getByRole('button', { name: /yes! let's go/i }))
  await userEvent.click(screen.getByRole('button', { name: /jogging/i }))
  await userEvent.click(screen.getByRole('button', { name: /^3:00 pm$/i }))
  await userEvent.type(screen.getByLabelText(/preferred date/i), '2026-12-20')
  await userEvent.click(screen.getByRole('button', { name: /continue/i }))
  await userEvent.click(screen.getByRole('button', { name: /looks good/i }))
  await userEvent.click(screen.getByRole('button', { name: /restart/i }))

  await userEvent.click(screen.getByRole('button', { name: /yes! let's go/i }))
  expect(screen.getByLabelText(/preferred date/i)).toHaveValue('')
  expect(screen.getByRole('button', { name: /jogging/i })).toHaveAttribute('aria-pressed', 'false')
  expect(screen.getByRole('button', { name: /continue/i })).toBeDisabled()
})
