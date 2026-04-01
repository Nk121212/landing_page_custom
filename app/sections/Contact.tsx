'use client'

import type { SiteConfig } from '@/types/site'
import { useReveal } from '@/hooks/useReveal'
import { MapPin, Phone, Mail, Clock, MessageCircle, Instagram, Facebook } from 'lucide-react'

interface ContactProps { config: SiteConfig }

export default function Contact({ config }: ContactProps) {
  const { contact, site } = config
  if (!contact.show) return null
  const { ref } = useReveal()

  const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`

  return (
    <section id="contact" className="section-padding" style={{ background: 'var(--bg)' }}>
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="reveal text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--brand-600)' }}>
            Kontak
          </p>
          <h2
            className="font-display font-bold mb-3"
            style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--text)' }}
          >
            {contact.title}
          </h2>
          <p className="text-base" style={{ color: 'var(--muted)' }}>{contact.subtitle}</p>
        </div>

        <div ref={ref} className="reveal grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left: Info cards */}
          <div className="flex flex-col gap-4">
            {site.whatsapp && (
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-2xl p-5 transition-transform hover:-translate-y-0.5"
                style={{ background: '#25D366', color: '#fff' }}
              >
                <MessageCircle size={22} className="flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">WhatsApp</p>
                  <p className="text-sm opacity-90">+{site.whatsapp}</p>
                  <p className="text-xs opacity-75 mt-1">Klik untuk chat langsung</p>
                </div>
              </a>
            )}

            {[
              site.address && { icon: <MapPin size={20} />, label: 'Alamat', value: site.address, href: site.maps },
              site.email && { icon: <Mail size={20} />, label: 'Email', value: site.email, href: `mailto:${site.email}` },
            ].filter(Boolean).map((item: any, i) => (
              <a
                key={i}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-2xl p-5 transition-transform hover:-translate-y-0.5"
                style={{ background: 'var(--brand-50)' }}
              >
                <span style={{ color: 'var(--brand-600)', marginTop: '2px', flexShrink: 0 }}>{item.icon}</span>
                <div>
                  <p className="font-semibold text-sm" style={{ color: 'var(--text)' }}>{item.label}</p>
                  <p className="text-sm" style={{ color: 'var(--muted)' }}>{item.value}</p>
                </div>
              </a>
            ))}

            {/* Hours */}
            {contact.hours.length > 0 && (
              <div
                className="flex items-start gap-4 rounded-2xl p-5"
                style={{ background: 'var(--brand-50)' }}
              >
                <Clock size={20} style={{ color: 'var(--brand-600)', marginTop: '2px', flexShrink: 0 }} />
                <div className="flex-1">
                  <p className="font-semibold text-sm mb-2" style={{ color: 'var(--text)' }}>Jam Operasional</p>
                  <div className="flex flex-col gap-1">
                    {contact.hours.map((h, i) => (
                      <div key={i} className="flex justify-between text-sm" style={{ color: 'var(--muted)' }}>
                        <span>{h.day}</span>
                        <span className="font-medium" style={{ color: 'var(--text)' }}>{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Social */}
            <div
              className="rounded-2xl p-5"
              style={{ background: 'var(--brand-50)' }}
            >
              <p className="font-semibold text-sm mb-3" style={{ color: 'var(--text)' }}>Media Sosial</p>
              <div className="flex gap-3">
                {site.instagram && (
                  <a
                    href={`https://instagram.com/${site.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-opacity hover:opacity-80"
                    style={{ background: 'var(--brand-600)', color: '#fff' }}
                  >
                    <Instagram size={15} />
                    Instagram
                  </a>
                )}
                {site.facebook && (
                  <a
                    href={`https://facebook.com/${site.facebook}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-opacity hover:opacity-80"
                    style={{ background: '#1877F2', color: '#fff' }}
                  >
                    <Facebook size={15} />
                    Facebook
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right: CTA card */}
          <div
            className="rounded-3xl p-8 flex flex-col gap-6 text-center"
            style={{ background: 'var(--brand-600)' }}
          >
            <div>
              <p className="font-display font-bold text-2xl text-white mb-2">Siap untuk mulai?</p>
              <p className="text-sm text-white opacity-80 leading-relaxed">
                Hubungi kami sekarang dan dapatkan layanan terbaik dari {site.name}.
              </p>
            </div>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-base transition-opacity hover:opacity-90"
              style={{ background: '#fff', color: 'var(--brand-800)' }}
            >
              <MessageCircle size={18} />
              Chat via WhatsApp
            </a>
            <p className="text-xs text-white opacity-60">
              Biasanya membalas dalam &lt; 1 jam
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
