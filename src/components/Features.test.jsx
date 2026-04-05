import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import Features from './Features'

// Mock gsap
vi.mock('gsap', () => {
  return {
    gsap: {
      registerPlugin: vi.fn(),
      context: vi.fn((cb) => {
        cb()
        return { revert: vi.fn() }
      }),
      fromTo: vi.fn(),
    }
  }
})

vi.mock('gsap/ScrollTrigger', () => {
  return {
    ScrollTrigger: {}
  }
})

// Mock framer-motion
vi.mock('framer-motion', () => {
  return {
    motion: {
      div: ({ children, ...props }) => {
        // Exclude framer-motion specific props that might cause issues when rendered directly
        const { whileHover, initial, whileInView, transition, viewport, ...validProps } = props;
        return <div {...validProps}>{children}</div>
      }
    }
  }
})

describe('Features', () => {
  it('renders the main heading', () => {
    render(<Features />)
    const headingText = screen.getByText(/Built for the way/i)
    expect(headingText).toBeInTheDocument()
  })

  it('renders all feature items', () => {
    render(<Features />)

    // Check for the labels/titles of the features
    expect(screen.getByText(/A home that/i)).toBeInTheDocument()
    expect(screen.getByText(/Pomodoro meets/i)).toBeInTheDocument()
    expect(screen.getByText(/Your personal AI/i)).toBeInTheDocument()
    expect(screen.getByText(/Cognitive insights/i)).toBeInTheDocument()
  })

  it('renders descriptions correctly', () => {
    render(<Features />)

    expect(screen.getByText(/Greeted by Kesari AI Coach every session/i)).toBeInTheDocument()
    expect(screen.getByText(/Choose Pomodoro or Deep Focus/i)).toBeInTheDocument()
  })
})
