import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { InvitationPage } from './InvitationPage'

test('renders the exact headline and supporting message', () => {
  render(<InvitationPage onAccept={() => {}} />)
  expect(screen.getByText('Hey AU, are you free later? 👀')).toBeInTheDocument()
  expect(screen.getByText(/maybe we could go jogging together/i)).toBeInTheDocument()
})

test('"tell me more" reveals the playful extra message without calling onAccept', async () => {
  const onAccept = vi.fn()
  render(<InvitationPage onAccept={onAccept} />)
  await userEvent.click(screen.getByRole('button', { name: /tell me more/i }))
  expect(screen.getByTestId('extra-message')).toBeInTheDocument()
  expect(onAccept).not.toHaveBeenCalled()
})

test('clicking "YES" calls onAccept', async () => {
  const onAccept = vi.fn()
  render(<InvitationPage onAccept={onAccept} />)
  await userEvent.click(screen.getByRole('button', { name: /yes! let's go/i }))
  expect(onAccept).toHaveBeenCalledTimes(1)
})

test('clicking "No" shows the decline screen without calling onAccept', async () => {
  const onAccept = vi.fn()
  render(<InvitationPage onAccept={onAccept} />)
  await userEvent.click(screen.getByRole('button', { name: /^no/i }))
  expect(screen.getByText(/aww, okay/i)).toBeInTheDocument()
  expect(onAccept).not.toHaveBeenCalled()
})

test('the decline screen offers a way back to agreeing', async () => {
  const onAccept = vi.fn()
  render(<InvitationPage onAccept={onAccept} />)
  await userEvent.click(screen.getByRole('button', { name: /^no/i }))
  await userEvent.click(screen.getByRole('button', { name: /wait, let's go/i }))
  expect(onAccept).toHaveBeenCalledTimes(1)
})
