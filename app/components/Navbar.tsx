'use client'

import { useState, useEffect } from 'react'
import type { SiteConfig } from '@/types/site'
import { Menu, X } from 'lucide-react'
import clsx from 'clsx'

interface NavbarProps { config: SiteConfig }

const navLinks = [
  { href: '#about',        label: 'Tentang' },
  { href: '#products',     label: 'Produk' },
  { href: '#testimonials', label: 'Ulasan' },
  { href: '#contact',      label: 'Kontak' },
]

export default function Navbar({ config }: NavbarProps) {
  const [open,      setOpen]      = useState(false)
  const [scrolled,  setScrolled]  = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const handleNav = (href: string) => {
    setOpen(false)
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }, 150)
  }

  return (
    <>
      <header
        className={clsx(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
        )}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 font-display font-bold text-xl" style={{ color: 'var(--brand-600)' }}>
            {config.site.logo && (
              <img
                src={config.site.logo}
                alt={config.site.name}
                className="h-8 w-auto object-contain"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
              />
            )}
            <span>{config.site.name}</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <button
                key={l.href}
                onClick={() => handleNav(l.href)}
                className="text-sm font-medium transition-colors hover:text-brand"
                style={{ color: 'var(--muted)' }}
              >
                {l.label}
              </button>
            ))}
            <a
              href={`https://wa.me/${config.site.whatsapp}?text=${encodeURIComponent(config.site.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !py-2 !px-5 !text-sm"
            >
              Pesan Sekarang
            </a>
          </nav>

          {/* Mobile burger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg"
            aria-label="Toggle menu"
            style={{ color: 'var(--brand-600)' }}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={clsx(
          'fixed inset-0 z-40 md:hidden transition-all duration-300',
          open ? 'pointer-events-auto' : 'pointer-events-none'
        )}
      >
        {/* Backdrop */}
        <div
          onClick={() => setOpen(false)}
          className={clsx('absolute inset-0 bg-black/40 transition-opacity', open ? 'opacity-100' : 'opacity-0')}
        />
        {/* Drawer */}
        <div
          className={clsx(
            'absolute top-0 right-0 bottom-0 w-72 bg-white flex flex-col pt-20 pb-8 px-6 shadow-2xl transition-transform duration-300',
            open ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          <nav className="flex flex-col gap-1">
            {navLinks.map((l) => (
              <button
                key={l.href}
                onClick={() => handleNav(l.href)}
                className="text-left py-3 px-4 rounded-xl text-base font-medium transition-colors hover:bg-brand-light"
                style={{ color: 'var(--text)' }}
              >
                {l.label}
              </button>
            ))}
          </nav>
          <div className="mt-auto">
            <a
              href={`https://wa.me/${config.site.whatsapp}?text=${encodeURIComponent(config.site.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full justify-center"
            >
              Pesan via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
