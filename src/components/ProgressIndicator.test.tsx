import { render, screen } from '@testing-library/react'
import { ProgressIndicator } from './ProgressIndicator'

test('marks the current step as active and earlier steps as complete', () => {
  render(<ProgressIndicator currentStep="review" />)
  const steps = screen.getAllByTestId(/progress-step-/)
  expect(steps).toHaveLength(4)
  expect(steps[2]).toHaveAttribute('data-state', 'active')
  expect(steps[0]).toHaveAttribute('data-state', 'complete')
  expect(steps[3]).toHaveAttribute('data-state', 'upcoming')
})
