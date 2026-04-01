'use client'

import type { SiteConfig } from '@/types/site'
import { useReveal } from '@/hooks/useReveal'
import { MessageCircle } from 'lucide-react'

interface ProductsProps { config: SiteConfig }

export default function Products({ config }: ProductsProps) {
  const { products, site } = config
  if (!products.show) return null
  const { ref } = useReveal()

  const orderLink = (name: string) =>
    `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Halo, saya ingin memesan ${name}`)}`

  return (
    <section id="products" className="section-padding" style={{ background: 'var(--bg)' }}>
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="reveal text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--brand-600)' }}>
            Menu
          </p>
          <h2
            className="font-display font-bold mb-3"
            style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--text)' }}
          >
            {products.title}
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: 'var(--muted)' }}>
            {products.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.items.map((item, i) => (
            <div
              key={item.id}
              className="reveal group rounded-2xl overflow-hidden transition-transform hover:-translate-y-1"
              style={{
                background: '#fff',
                boxShadow: '0 2px 12px rgba(0,0,0,0.07)',
                transitionDelay: `${i * 80}ms`,
              }}
            >
              {/* Image */}
              <div className="relative" style={{ aspectRatio: '4/3', background: 'var(--brand-50)' }}>
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const t = e.target as HTMLImageElement
                      t.style.display = 'none'
                      const p = t.parentElement
                      if (p) p.innerHTML = `<div class="img-placeholder w-full h-full flex-col gap-1"><span style="font-size:2.5rem">☕</span></div>`
                    }}
                  />
                ) : (
                  <div className="img-placeholder w-full h-full">
                    <span style={{ fontSize: '2.5rem' }}>☕</span>
                  </div>
                )}

                {item.badge && (
                  <span
                    className="absolute top-3 left-3 text-xs font-bold px-2 py-1 rounded-full"
                    style={{ background: 'var(--brand-600)', color: '#fff' }}
                  >
                    {item.badge}
                  </span>
                )}
              </div>

              {/* Info */}
              <div className="p-4">
                <h3 className="font-semibold text-base mb-1" style={{ color: 'var(--text)' }}>{item.name}</h3>
                <p className="text-xs leading-relaxed mb-3" style={{ color: 'var(--muted)' }}>{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-base" style={{ color: 'var(--brand-600)' }}>
                    {site.currency} {item.price}
                  </span>
                  <a
                    href={orderLink(item.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors"
                    style={{ background: 'var(--brand-50)', color: 'var(--brand-800)' }}
                  >
                    <MessageCircle size={12} />
                    Pesan
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
