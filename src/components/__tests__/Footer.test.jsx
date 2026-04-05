import React from 'react'
import { render, screen } from '@testing-library/react'
import Footer from '../Footer'

describe('Footer Component', () => {
  it('renders without crashing', () => {
    render(<Footer />)
    const footerElement = screen.getByRole('contentinfo')
    expect(footerElement).toBeInTheDocument()
  })

  it('displays the brand name', () => {
    render(<Footer />)
    const brandName = screen.getByText('Study')
    expect(brandName).toBeInTheDocument()
    const brandNameSuffix = screen.getByText('Hub')
    expect(brandNameSuffix).toBeInTheDocument()
  })

  it('displays the current year in the copyright notice', () => {
    render(<Footer />)
    const currentYear = new Date().getFullYear()
    const copyrightText = screen.getByText(new RegExp(`© ${currentYear} Intellivex AI. All rights reserved.`))
    expect(copyrightText).toBeInTheDocument()
  })

  it('renders Product links', () => {
    render(<Footer />)
    const productLinks = ['Features', 'Screenshots', 'Download Android', 'Download Windows', 'Changelog']
    productLinks.forEach(link => {
      expect(screen.getByText(link)).toBeInTheDocument()
    })
  })

  it('renders Company links', () => {
    render(<Footer />)
    const companyLinks = ['About Intellivex AI', 'Privacy Policy', 'Terms of Service', 'Contact Us', 'Blog']
    companyLinks.forEach(link => {
      expect(screen.getByText(link)).toBeInTheDocument()
    })
  })

  it('renders social media icons', () => {
    render(<Footer />)
    const socialLinks = ['Twitter/X', 'Instagram', 'LinkedIn']
    socialLinks.forEach(label => {
      expect(screen.getByLabelText(label)).toBeInTheDocument()
    })
  })

  it('displays systems operational status', () => {
    render(<Footer />)
    expect(screen.getByText('All systems operational')).toBeInTheDocument()
  })
})
