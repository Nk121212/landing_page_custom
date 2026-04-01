'use client'

import type { SiteConfig } from '@/types/site'
import { Instagram, Facebook, MessageCircle } from 'lucide-react'

interface FooterProps { config: SiteConfig }

export default function Footer({ config }: FooterProps) {
  const { site, footer } = config
  const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`

  return (
    <footer
      className="py-10 px-4 sm:px-6"
      style={{ background: 'var(--brand-900, #1C1917)', color: '#fff' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center sm:text-left">
            <p className="font-display font-bold text-xl mb-1">{site.name}</p>
            <p className="text-sm opacity-50">{site.tagline}</p>
          </div>

          {/* Social */}
          <div className="flex items-center gap-3">
            {site.instagram && (
              <a
                href={`https://instagram.com/${site.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-opacity hover:opacity-70"
                style={{ background: 'rgba(255,255,255,0.1)' }}
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
            )}
            {site.facebook && (
              <a
                href={`https://facebook.com/${site.facebook}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-opacity hover:opacity-70"
                style={{ background: 'rgba(255,255,255,0.1)' }}
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
            )}
            {site.whatsapp && (
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-opacity hover:opacity-70"
                style={{ background: 'rgba(255,255,255,0.1)' }}
                aria-label="WhatsApp"
              >
                <MessageCircle size={16} />
              </a>
            )}
          </div>
        </div>

        <div
          className="mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs"
          style={{ borderTop: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.4)' }}
        >
          <p>{footer.copyright}</p>
          <p>{footer.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
