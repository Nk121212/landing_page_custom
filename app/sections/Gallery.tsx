'use client'

import type { SiteConfig } from '@/types/site'
import { useReveal } from '@/hooks/useReveal'
import { useState } from 'react'
import { X } from 'lucide-react'

interface GalleryProps { config: SiteConfig }

export default function Gallery({ config }: GalleryProps) {
  const { gallery } = config
  if (!gallery.show || !gallery.images.length) return null
  const { ref } = useReveal()
  const [lightbox, setLightbox] = useState<string | null>(null)

  return (
    <section id="gallery" className="section-padding" style={{ background: 'var(--bg)' }}>
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="reveal text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--brand-600)' }}>
            Galeri
          </p>
          <h2
            className="font-display font-bold"
            style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--text)' }}
          >
            {gallery.title}
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          {gallery.images.map((src, i) => (
            <div
              key={i}
              className="reveal group relative overflow-hidden rounded-2xl cursor-pointer"
              style={{
                aspectRatio: i % 5 === 0 ? '4/5' : '4/3',
                background: 'var(--brand-50)',
                transitionDelay: `${i * 60}ms`,
              }}
              onClick={() => setLightbox(src)}
            >
              <img
                src={src}
                alt={`Galeri ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  const t = e.target as HTMLImageElement
                  t.style.display = 'none'
                  const p = t.parentElement
                  if (p) p.innerHTML = `<div class="img-placeholder w-full h-full flex-col gap-1"><span style="font-size:2rem">🖼️</span><span style="font-size:0.75rem;opacity:0.5">Foto ${i + 1}</span></div>`
                }}
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                style={{ background: 'rgba(0,0,0,0.3)' }}
              >
                <span className="text-white text-sm font-medium">Lihat</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.85)' }}
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 text-white bg-white/20 rounded-full p-2 hover:bg-white/30 transition-colors"
            onClick={() => setLightbox(null)}
            aria-label="Tutup"
          >
            <X size={20} />
          </button>
          <img
            src={lightbox}
            alt="Preview"
            className="max-w-full max-h-full rounded-xl object-contain"
            style={{ maxHeight: '90vh' }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
