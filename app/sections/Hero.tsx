'use client'

import type { SiteConfig } from '@/types/site'
import { MessageCircle, ChevronDown } from 'lucide-react'
import { useEffect, useRef } from 'react'

interface HeroProps { config: SiteConfig }

export default function Hero({ config }: HeroProps) {
  const { hero, site } = config
  const imgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = document.querySelector('.hero-content') as HTMLElement
    if (el) {
      el.style.opacity = '0'
      el.style.transform = 'translateY(32px)'
      setTimeout(() => {
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease'
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      }, 100)
    }
  }, [])

  const scrollDown = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'var(--bg)' }}
    >
      {/* Decorative background shapes */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 80% 50%, var(--brand-400) 0%, transparent 70%)`,
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-5 pointer-events-none"
        style={{ background: 'var(--brand-600)', transform: 'translate(-40%, 40%)' }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* Left: Text */}
          <div className="hero-content">
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              {hero.badges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold"
                  style={{ background: 'var(--brand-50)', color: 'var(--brand-800)' }}
                >
                  {badge}
                </span>
              ))}
            </div>

            {/* Headline */}
            <h1 className="font-display font-bold leading-tight mb-4" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.75rem)' }}>
              <span style={{ color: 'var(--text)' }}>{hero.headline}</span>
              <br />
              <span style={{ color: 'var(--brand-600)' }} className="italic">{hero.headlineAccent}</span>
            </h1>

            {/* Subheadline */}
            <p
              className="text-base sm:text-lg leading-relaxed mb-8 max-w-lg"
              style={{ color: 'var(--muted)' }}
            >
              {hero.subheadline}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle size={18} />
                {hero.ctaPrimary}
              </a>
              <button
                onClick={() => document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline"
              >
                {hero.ctaSecondary}
              </button>
            </div>

            {/* Trust indicator */}
            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-2">
                {['A','B','C','D'].map((l) => (
                  <div
                    key={l}
                    className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold"
                    style={{ background: 'var(--brand-600)', color: '#fff' }}
                  >
                    {l}
                  </div>
                ))}
              </div>
              <p className="text-sm" style={{ color: 'var(--muted)' }}>
                <span className="font-semibold" style={{ color: 'var(--text)' }}>10.000+</span> pelanggan puas
              </p>
            </div>
          </div>

          {/* Right: Hero image */}
          <div ref={imgRef} className="relative flex justify-center lg:justify-end">
            <div
              className="relative rounded-3xl overflow-hidden shadow-2xl"
              style={{
                width: 'min(460px, 100%)',
                aspectRatio: '4/5',
                background: 'var(--brand-50)',
              }}
            >
              {hero.heroImage ? (
                <img
                  src={hero.heroImage}
                  alt={site.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const t = e.target as HTMLImageElement
                    t.style.display = 'none'
                    const parent = t.parentElement
                    if (parent) {
                      parent.innerHTML = `<div class="img-placeholder w-full h-full flex-col gap-2"><span style="font-size:4rem">☕</span><span style="font-size:1rem;opacity:0.6">Gambar Hero</span></div>`
                    }
                  }}
                />
              ) : (
                <div className="img-placeholder w-full h-full flex-col gap-2">
                  <span style={{ fontSize: '4rem' }}>☕</span>
                  <span style={{ fontSize: '1rem', opacity: 0.6 }}>Gambar Hero</span>
                </div>
              )}

              {/* Floating card */}
              <div
                className="absolute bottom-6 left-6 right-6 rounded-2xl px-4 py-3 flex items-center gap-3"
                style={{ background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(8px)' }}
              >
                <span style={{ fontSize: '1.5rem' }}>⭐</span>
                <div>
                  <p className="text-xs font-semibold" style={{ color: 'var(--text)' }}>Rating Terbaik</p>
                  <p className="text-xs" style={{ color: 'var(--muted)' }}>4.9/5 dari 2.000+ ulasan</p>
                </div>
              </div>
            </div>

            {/* Decorative dot pattern */}
            <div
              className="absolute -bottom-8 -left-8 w-32 h-32 opacity-20 pointer-events-none"
              style={{
                backgroundImage: `radial-gradient(var(--brand-600) 1.5px, transparent 1.5px)`,
                backgroundSize: '12px 12px',
              }}
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-50 hover:opacity-100 transition-opacity"
        aria-label="Scroll down"
      >
        <span className="text-xs font-medium" style={{ color: 'var(--muted)' }}>Scroll</span>
        <ChevronDown size={20} style={{ color: 'var(--brand-600)', animation: 'float 2s ease-in-out infinite' }} />
      </button>
    </section>
  )
}
