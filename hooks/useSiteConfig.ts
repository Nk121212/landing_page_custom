'use client'

import { useState, useEffect } from 'react'
import type { SiteConfig } from '@/types/site'

export function useSiteConfig() {
  const [config, setConfig] = useState<SiteConfig | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/config')
      .then((r) => r.json())
      .then((data) => {
        setConfig(data)
        applyTheme(data.theme)
      })
      .catch(() => setError('Gagal memuat konfigurasi'))
      .finally(() => setLoading(false))
  }, [])

  return { config, loading, error }
}

function applyTheme(theme: SiteConfig['theme']) {
  const root = document.documentElement
  root.style.setProperty('--brand-50',  theme.primaryLight)
  root.style.setProperty('--brand-400', theme.primaryMid)
  root.style.setProperty('--brand-600', theme.primaryColor)
  root.style.setProperty('--brand-800', theme.primaryDark)
  root.style.setProperty('--accent',    theme.accentColor)
  root.style.setProperty('--bg',        theme.bgColor)
  root.style.setProperty('--text',      theme.textColor)
  root.style.setProperty('--muted',     theme.textMuted)
}
