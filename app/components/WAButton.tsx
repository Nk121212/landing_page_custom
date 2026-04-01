'use client'

import type { SiteConfig } from '@/types/site'
import { MessageCircle } from 'lucide-react'
import { useState, useEffect } from 'react'

interface WAButtonProps { config: SiteConfig }

export default function WAButton({ config }: WAButtonProps) {
  const [visible, setVisible] = useState(false)
  const { site } = config

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 2000)
    return () => clearTimeout(t)
  }, [])

  if (!site.whatsapp) return null

  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat via WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-full shadow-lg font-semibold text-sm text-white transition-all duration-300"
      style={{
        background: '#25D366',
        opacity: visible ? 1 : 0,
        transform: visible ? 'scale(1)' : 'scale(0.8)',
        transitionTimingFunction: 'cubic-bezier(0.34,1.56,0.64,1)',
      }}
    >
      <MessageCircle size={20} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}
