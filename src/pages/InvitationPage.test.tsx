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
