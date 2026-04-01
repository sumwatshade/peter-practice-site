import { render, screen } from '@testing-library/react'
import Header from '../../components/Header'

describe('Header', () => {
  it('renders site title and navigation links', () => {
    render(<Header />)
    expect(screen.getByText(/Peter Hsu/i)).toBeInTheDocument()
    expect(screen.getByText(/Home/i)).toBeInTheDocument()
    expect(screen.getByText(/Contact/i)).toBeInTheDocument()
  })
})
import { render, screen } from '@testing-library/react'
import Header from '../../components/Header'

describe('Header', () => {
  it('renders site title and navigation links', () => {
    render(<Header />)
    expect(screen.getByText(/Peter Hsu/i)).toBeInTheDocument()
    expect(screen.getByText(/Home/i)).toBeInTheDocument()
    expect(screen.getByText(/Contact/i)).toBeInTheDocument()
  })
})
