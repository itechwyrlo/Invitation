import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { InvitationCard } from './InvitationCard'
import { unmuteBackgroundMusic } from './BackgroundMusic'

vi.mock('./BackgroundMusic', () => ({
  unmuteBackgroundMusic: vi.fn(),
}))

afterEach(() => {
  vi.clearAllMocks()
})

test('clicking "YES" unmutes the background music', async () => {
  render(<InvitationCard onAccept={() => {}} />)
  await userEvent.click(screen.getByRole('button', { name: /yes! let's go/i }))
  expect(unmuteBackgroundMusic).toHaveBeenCalledTimes(1)
})

test('clicking "No" unmutes the background music', async () => {
  render(<InvitationCard onAccept={() => {}} />)
  await userEvent.click(screen.getByRole('button', { name: /^no/i }))
  expect(unmuteBackgroundMusic).toHaveBeenCalledTimes(1)
})
