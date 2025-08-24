import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import HeavyComponent from '@/components/HeavyComponent'
import LazyChart from '@/components/LazyChart'
import DynamicModal from '@/components/DynamicModal'

describe('Component Tests', () => {
  it('renders HeavyComponent correctly', () => {
    render(<HeavyComponent />)
    expect(screen.getByText('Heavy Component')).toBeInTheDocument()
    expect(screen.getByText(/This component performs heavy calculations/)).toBeInTheDocument()
  })

  it('renders LazyChart correctly', () => {
    render(<LazyChart />)
    expect(screen.getByText('Lazy Loaded Chart')).toBeInTheDocument()
    expect(screen.getByText(/This is a simulated chart component/)).toBeInTheDocument()
  })

  it('renders DynamicModal correctly', () => {
    const onClose = () => {}
    render(<DynamicModal onClose={onClose} />)
    expect(screen.getByText('Dynamic Modal')).toBeInTheDocument()
    expect(screen.getByText(/This modal is loaded dynamically/)).toBeInTheDocument()
    expect(screen.getByText('Close Modal')).toBeInTheDocument()
  })
})