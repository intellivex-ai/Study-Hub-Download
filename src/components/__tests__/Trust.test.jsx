import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Trust from '../Trust';

// Mock GSAP to prevent animation issues in JSDOM
vi.mock('gsap', () => {
  return {
    gsap: {
      registerPlugin: vi.fn(),
      context: vi.fn((cb) => {
        cb(); // Execute the context immediately
        return { revert: vi.fn() };
      }),
      fromTo: vi.fn(),
    },
  };
});

// Mock ScrollTrigger
vi.mock('gsap/ScrollTrigger', () => {
  return {
    ScrollTrigger: {},
  };
});

describe('Trust Component', () => {
  it('renders the brand statement', () => {
    render(<Trust />);

    // Check headings
    expect(screen.getByText('About Intellivex AI')).toBeInTheDocument();
    expect(screen.getByText(/Not just an app/i)).toBeInTheDocument();
    expect(screen.getByText(/A study partner/i)).toBeInTheDocument();
  });

  it('renders the founder quote', () => {
    render(<Trust />);

    expect(screen.getByText('Yashlok Singh')).toBeInTheDocument();
    expect(screen.getByText('Founder, Intellivex AI')).toBeInTheDocument();
    expect(screen.getByText(/"I built StudyHub because I struggled to find a tool that actually understood what exam preparation felt like/i)).toBeInTheDocument();
  });

  it('renders all credibility items', () => {
    render(<Trust />);

    expect(screen.getByText('Intellivex AI Research')).toBeInTheDocument();
    expect(screen.getByText('Privacy First')).toBeInTheDocument();
    expect(screen.getByText('Always Improving')).toBeInTheDocument();
  });

  it('renders all stat items', () => {
    render(<Trust />);

    // Check values
    expect(screen.getByText('2,000+')).toBeInTheDocument();
    expect(screen.getByText('50K+')).toBeInTheDocument();
    expect(screen.getByText('98%')).toBeInTheDocument();
    expect(screen.getByText('4.9')).toBeInTheDocument();

    // Check labels
    expect(screen.getByText('Active Students')).toBeInTheDocument();
    expect(screen.getByText('Notes Generated')).toBeInTheDocument();
    expect(screen.getByText('Satisfaction Rate')).toBeInTheDocument();
    expect(screen.getByText('App Rating')).toBeInTheDocument();
  });
});
