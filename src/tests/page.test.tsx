import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Page from '../app/page'

describe('TraveLens Page', () => {
  it('renders the app title', () => {
    render(<Page />)
    expect(screen.getByText('TraveLens')).toBeDefined()
  })

  it('renders destination cards', () => {
    render(<Page />)
    const cards = screen.getAllByTestId('destination-card')
    expect(cards.length).toBeGreaterThan(0)
  })

  it('filters destinations by search', () => {
    render(<Page />)
    const input = screen.getByTestId('search-input')
    fireEvent.change(input, { target: { value: 'Tokio' } })
    const cards = screen.getAllByTestId('destination-card')
    expect(cards.length).toBe(1)
  })

  it('shows itinerary when clicking a destination', () => {
    render(<Page />)
    const cards = screen.getAllByTestId('destination-card')
    fireEvent.click(cards[0])
    expect(screen.getByTestId('itinerary-view')).toBeDefined()
  })

  it('goes back to catalog from itinerary', () => {
    render(<Page />)
    const cards = screen.getAllByTestId('destination-card')
    fireEvent.click(cards[0])
    fireEvent.click(screen.getByText('← Volver'))
    expect(screen.getAllByTestId('destination-card').length).toBeGreaterThan(0)
  })
})
