'use client'

import { useSiteConfig } from '@/hooks/useSiteConfig'
import LoadingSkeleton from './components/LoadingSkeleton'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WAButton from './components/WAButton'
import Hero from './sections/Hero'
import About from './sections/About'
import Features from './sections/Features'
import Products from './sections/Products'
import Testimonials from './sections/Testimonials'
import Gallery from './sections/Gallery'
import Contact from './sections/Contact'

export default function Home() {
  const { config, loading, error } = useSiteConfig()

  if (loading) return <LoadingSkeleton />

  if (error || !config) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center px-4">
        <div>
          <p className="text-4xl mb-4">⚠️</p>
          <h1 className="font-display font-bold text-2xl mb-2">Gagal memuat konfigurasi</h1>
          <p className="text-sm" style={{ color: 'var(--muted)' }}>
            Pastikan file <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">data/site.json</code> ada dan valid.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 btn-primary"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    )
  }

  return (
    <main>
      <Navbar      config={config} />
      <Hero        config={config} />
      <About       config={config} />
      <Features    config={config} />
      <Products    config={config} />
      <Testimonials config={config} />
      <Gallery     config={config} />
      <Contact     config={config} />
      <Footer      config={config} />
      <WAButton    config={config} />
    </main>
  )
}
