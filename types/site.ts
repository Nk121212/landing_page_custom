export interface SiteConfig {
  site: {
    name: string
    tagline: string
    description: string
    logo: string
    favicon: string
    language: string
    currency: string
    whatsapp: string
    whatsappMessage: string
    email: string
    address: string
    maps: string
    instagram: string
    facebook: string
    tiktok: string
  }
  theme: {
    primaryColor: string
    primaryLight: string
    primaryMid: string
    primaryDark: string
    accentColor: string
    bgColor: string
    textColor: string
    textMuted: string
  }
  hero: {
    headline: string
    headlineAccent: string
    subheadline: string
    ctaPrimary: string
    ctaSecondary: string
    heroImage: string
    badges: string[]
  }
  about: {
    show: boolean
    title: string
    body: string
    image: string
    stats: { value: string; label: string }[]
  }
  products: {
    show: boolean
    title: string
    subtitle: string
    items: {
      id: string
      name: string
      description: string
      price: string
      image: string
      badge: string
    }[]
  }
  features: {
    show: boolean
    title: string
    items: {
      icon: string
      title: string
      description: string
    }[]
  }
  testimonials: {
    show: boolean
    title: string
    items: {
      name: string
      role: string
      avatar: string
      text: string
      rating: number
    }[]
  }
  gallery: {
    show: boolean
    title: string
    images: string[]
  }
  contact: {
    show: boolean
    title: string
    subtitle: string
    hours: { day: string; time: string }[]
  }
  footer: {
    copyright: string
    tagline: string
  }
}
