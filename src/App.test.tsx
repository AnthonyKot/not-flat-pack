import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { App } from './App'

describe('manual application', () => {
  beforeEach(() => window.history.replaceState(null, '', '#cover'))

  it('opens on the manual cover and enters the inventory', async () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /bicycle no\. 1/i })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('link', { name: /open the boxes/i }))
    await waitFor(() => expect(screen.getByRole('heading', { name: /everything on the floor/i })).toBeInTheDocument())
    expect(window.location.hash).toBe('#parts')
  })

  it('opens the exploded canvas from the cover', async () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /see it in pieces/i }))
    await waitFor(() => expect(screen.getByLabelText(/exploded bicycle parts canvas/i)).toBeInTheDocument())
    expect(window.location.hash).toBe('#explode')
    expect(screen.getByText(/still on the floor/i)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /^01 frame, quantity 1$/i }))
    await waitFor(() => expect(screen.getByRole('heading', { name: /700c bicycle frame/i })).toBeInTheDocument())
    const scrubber = screen.getByRole('slider', { name: /reassembly progress/i })
    fireEvent.change(scrubber, { target: { value: '14' } })
    await waitFor(() => expect(screen.getByText('Complete')).toBeInTheDocument())
    expect(screen.getByText(/63 installed · 0 loose/i)).toBeInTheDocument()
  })

  it('supports direct links to an assembly step', () => {
    window.history.replaceState(null, '', '#step-12')
    render(<App />)
    expect(screen.getByRole('heading', { name: /let your feet participate/i })).toBeInTheDocument()
    expect(screen.getAllByText(/right tightens clockwise/i).length).toBeGreaterThan(0)
  })

  it('moves between steps with arrow keys', async () => {
    window.history.replaceState(null, '', '#step-01')
    render(<App />)
    fireEvent.keyDown(window, { key: 'ArrowRight' })
    await waitFor(() => expect(screen.getByRole('heading', { name: /give the frame a sense of direction/i })).toBeInTheDocument())
    expect(window.location.hash).toBe('#step-02')
  })
})
