import { lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'

const Marquee = lazy(() => import('./components/Marquee'))
const Features = lazy(() => import('./components/Features'))
const Screenshots = lazy(() => import('./components/Screenshots'))
const Trust = lazy(() => import('./components/Trust'))
const CTA = lazy(() => import('./components/CTA'))
const Footer = lazy(() => import('./components/Footer'))

const LoadingFallback = () => (
  <div className="w-full h-32 flex items-center justify-center">
    <div className="w-5 h-5 rounded-full border-2 border-[#6366F1] border-t-transparent animate-spin" />
  </div>
)

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<LoadingFallback />}>
          <Marquee />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <Features />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <Screenshots />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <Trust />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <CTA />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <Footer />
        </Suspense>
      </main>
    </div>
  )
}
