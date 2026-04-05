import React from 'react'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { vi, describe, it, expect, beforeEach } from 'vitest'
import Hero from './Hero'
import { gsap } from 'gsap'

// Mock gsap
vi.mock('gsap', () => {
  return {
    gsap: {
      context: vi.fn((cb) => {
        cb()
        return { revert: vi.fn() }
      }),
      timeline: vi.fn(() => ({
        fromTo: vi.fn().mockReturnThis(),
      })),
      to: vi.fn(),
    },
  }
})

// Mock framer-motion
vi.mock('framer-motion', () => {
  const React = require('react')
  return {
    motion: {
      div: React.forwardRef(({ children, ...props }, ref) => {
        // remove framer-motion specific props
        const { animate, initial, transition, whileHover, whileTap, ...rest } = props
        return <div ref={ref} {...rest}>{children}</div>
      }),
      a: React.forwardRef(({ children, ...props }, ref) => {
        const { animate, initial, transition, whileHover, whileTap, ...rest } = props
        return <a ref={ref} {...rest}>{children}</a>
      }),
    },
  }
})

// Mock lucide-react
vi.mock('lucide-react', () => ({
  ArrowRight: () => <svg data-testid="mock-arrow-right" />,
}))

// Mock DownloadButton
vi.mock('./DownloadButton', () => ({
  default: ({ href, download }) => (
    <button data-testid="mock-download-button" href={href} download={download}>
      Download Mock
    </button>
  ),
}))

describe('Hero Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders the main headlines', () => {
    render(<Hero />)
    expect(screen.getByText(/Your AI Study/i)).toBeInTheDocument()
    expect(screen.getByText(/Sanctuary\./i)).toBeInTheDocument()
  })

  it('renders the CTA buttons', () => {
    render(<Hero />)
    expect(screen.getByTestId('mock-download-button')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Explore Features/i })).toBeInTheDocument()
  })

  it('renders the floating phone mockup elements', () => {
    render(<Hero />)
    // Checking for text elements within the floating phone
    expect(screen.getByText('4:42')).toBeInTheDocument()
    expect(screen.getByText('Study streak')).toBeInTheDocument()
    expect(screen.getByText('14 days')).toBeInTheDocument()
    // Kesari AI Coach is also in the "Powered by" badge, so use getAllByText
    const aiCoachElements = screen.getAllByText('Kesari AI Coach')
    expect(aiCoachElements.length).toBeGreaterThan(0)
    expect(screen.getByText('XP earned')).toBeInTheDocument()
    expect(screen.getByText('+240 XP')).toBeInTheDocument()
  })

  it('calls gsap context on mount', () => {
    render(<Hero />)
    expect(gsap.context).toHaveBeenCalled()
    expect(gsap.timeline).toHaveBeenCalled()
    expect(gsap.to).toHaveBeenCalled()
  })
})
