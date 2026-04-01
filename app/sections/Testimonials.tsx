'use client'

import type { SiteConfig } from '@/types/site'
import { useReveal } from '@/hooks/useReveal'

interface TestimonialsProps { config: SiteConfig }

export default function Testimonials({ config }: TestimonialsProps) {
  const { testimonials } = config
  if (!testimonials.show) return null
  const { ref } = useReveal()

  return (
    <section id="testimonials" className="section-padding" style={{ background: 'var(--brand-50)' }}>
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="reveal text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--brand-600)' }}>
            Ulasan
          </p>
          <h2
            className="font-display font-bold"
            style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--text)' }}
          >
            {testimonials.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.items.map((t, i) => (
            <div
              key={i}
              className="reveal rounded-2xl p-6 flex flex-col gap-4"
              style={{
                background: '#fff',
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                transitionDelay: `${i * 100}ms`,
              }}
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <span key={j} style={{ color: '#F59E0B', fontSize: '1rem' }}>★</span>
                ))}
              </div>

              {/* Text */}
              <p className="text-sm leading-relaxed italic flex-1" style={{ color: 'var(--text)' }}>
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t" style={{ borderColor: 'var(--brand-50)' }}>
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
                  style={{ background: 'var(--brand-600)', color: '#fff' }}
                >
                  {t.avatar
                    ? <img src={t.avatar} alt={t.name} className="w-full h-full object-cover rounded-full" />
                    : t.name.charAt(0).toUpperCase()
                  }
                </div>
                <div>
                  <p className="font-semibold text-sm" style={{ color: 'var(--text)' }}>{t.name}</p>
                  <p className="text-xs" style={{ color: 'var(--muted)' }}>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
