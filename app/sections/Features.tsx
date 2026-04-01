'use client'

import type { SiteConfig } from '@/types/site'
import { useReveal } from '@/hooks/useReveal'
import { Leaf, Zap, Shield, Heart, Star, Clock, Award, Truck } from 'lucide-react'

interface FeaturesProps { config: SiteConfig }

const iconMap: Record<string, React.ReactNode> = {
  leaf:   <Leaf size={24} />,
  zap:    <Zap size={24} />,
  shield: <Shield size={24} />,
  heart:  <Heart size={24} />,
  star:   <Star size={24} />,
  clock:  <Clock size={24} />,
  award:  <Award size={24} />,
  truck:  <Truck size={24} />,
}

export default function Features({ config }: FeaturesProps) {
  const { features } = config
  if (!features.show) return null
  const { ref } = useReveal()

  return (
    <section className="section-padding" style={{ background: 'var(--brand-50)' }}>
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="reveal text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--brand-600)' }}>
            Keunggulan
          </p>
          <h2
            className="font-display font-bold"
            style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--text)' }}
          >
            {features.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.items.map((item, i) => (
            <div
              key={i}
              className="reveal rounded-2xl p-6 text-center transition-transform hover:-translate-y-1"
              style={{
                background: '#fff',
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                transitionDelay: `${i * 80}ms`,
              }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ background: 'var(--brand-50)', color: 'var(--brand-600)' }}
              >
                {iconMap[item.icon] ?? <Star size={24} />}
              </div>
              <h3 className="font-semibold text-base mb-2" style={{ color: 'var(--text)' }}>{item.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
