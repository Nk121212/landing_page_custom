'use client'

import type { SiteConfig } from '@/types/site'
import { useReveal } from '@/hooks/useReveal'

interface AboutProps { config: SiteConfig }

export default function About({ config }: AboutProps) {
  const { about, site } = config
  if (!about.show) return null

  const { ref } = useReveal()

  return (
    <section id="about" className="section-padding" style={{ background: 'var(--bg)' }}>
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="reveal grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div
              className="rounded-3xl overflow-hidden shadow-xl"
              style={{ aspectRatio: '4/3', background: 'var(--brand-50)' }}
            >
              {about.image ? (
                <img
                  src={about.image}
                  alt="Tentang kami"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const t = e.target as HTMLImageElement
                    t.style.display = 'none'
                    const p = t.parentElement
                    if (p) p.innerHTML = `<div class="img-placeholder w-full h-full flex-col gap-2"><span style="font-size:3rem">🏪</span><span style="font-size:0.875rem;opacity:0.6">Foto Toko</span></div>`
                  }}
                />
              ) : (
                <div className="img-placeholder w-full h-full flex-col gap-2">
                  <span style={{ fontSize: '3rem' }}>🏪</span>
                  <span style={{ fontSize: '0.875rem', opacity: 0.6 }}>Foto Toko</span>
                </div>
              )}
            </div>

            {/* Accent box */}
            <div
              className="absolute -bottom-5 -right-5 rounded-2xl px-5 py-4 shadow-lg hidden sm:block"
              style={{ background: 'var(--brand-600)' }}
            >
              <p className="text-2xl font-bold text-white">5+</p>
              <p className="text-xs text-white opacity-80">Tahun Berpengalaman</p>
            </div>
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--brand-600)' }}>
              Tentang Kami
            </p>
            <h2
              className="font-display font-bold mb-5 leading-tight"
              style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--text)' }}
            >
              {about.title}
            </h2>
            <p className="text-base leading-relaxed mb-8" style={{ color: 'var(--muted)' }}>
              {about.body}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {about.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl px-5 py-4"
                  style={{ background: 'var(--brand-50)' }}
                >
                  <p className="font-display font-bold text-2xl" style={{ color: 'var(--brand-600)' }}>
                    {s.value}
                  </p>
                  <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
