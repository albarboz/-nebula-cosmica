import type { Lang } from '../context/LanguageContext'

/* ─── Nav ──────────────────────────────────────────────── */
export const nav: Record<Lang, { links: { label: string; href: string }[]; langToggle: string }> = {
  es: {
    links: [
      { label: 'Sobre Mí', href: '#about' },
      { label: 'Servicios', href: '#services' },
      { label: 'Eventos', href: '#events' },
      { label: 'Contacto', href: '#contact' },
    ],
    langToggle: 'English',
  },
  en: {
    links: [
      { label: 'About', href: '#about' },
      { label: 'Services', href: '#services' },
      { label: 'Events', href: '#events' },
      { label: 'Contact', href: '#contact' },
    ],
    langToggle: 'Español',
  },
}

/* ─── Hero ─────────────────────────────────────────────── */
export const hero: Record<Lang, {
  eyebrow: string
  title: string
  subtitle: string
  tagline: string
  cta: string
  ctaSecondary: string
}> = {
  es: {
    eyebrow: 'Sanación · Ceremonia · Transformación',
    title: 'Nebula Cósmica',
    subtitle: 'Sanadora espiritual en Monroe, WA',
    tagline: 'Un espacio para liberar, perdonar y reconectar con el alma',
    cta: 'Descubre tu Camino',
    ctaSecondary: 'Próximas Ceremonias',
  },
  en: {
    eyebrow: 'Healing · Ceremony · Transformation',
    title: 'Nebula Cósmica',
    subtitle: 'Spiritual healer in Monroe, WA',
    tagline: 'A space to release, forgive, and reconnect with the soul',
    cta: 'Begin the Journey',
    ctaSecondary: 'Upcoming Ceremonies',
  },
}

/* ─── About ─────────────────────────────────────────────── */
export const about: Record<Lang, {
  eyebrow: string
  title: string
  paragraphs: string[]
  closing: string
}> = {
  es: {
    eyebrow: 'Sobre Mí',
    title: 'El cuerpo recuerda lo que la mente olvida',
    paragraphs: [
      'Soy una sanadora espiritual radicada en Monroe, Washington, con años de práctica en medicina energética y ceremonia sagrada.',
      'Mi trabajo nace de las tradiciones espirituales y ancestrales latinoamericanas — sosteniendo espacios donde la pérdida puede nombrarse, el alma puede respirar, y la plenitud que siempre estuvo ahí puede volver a sentirse.',
      'Facilito ceremonias, retiros transformadores y sesiones individuales en persona y en línea, para quienes sienten el llamado desde donde sea que estén.',
    ],
    closing: 'Tu sanación ya vive en ti. Yo solo sostengo el espacio.',
  },
  en: {
    eyebrow: 'About',
    title: 'The body remembers what the mind forgets',
    paragraphs: [
      'I am a spiritual healer based in Monroe, Washington, with years of practice in energy medicine and sacred ceremony.',
      'My work is rooted in Latin American spiritual and ancestral traditions — holding spaces where loss can be named, the soul can breathe, and the wholeness that was always there can be felt again.',
      'I facilitate ceremonies, transformative retreats, and one-on-one sessions — in person and online, for those who feel the call from wherever they are.',
    ],
    closing: 'Your healing already lives in you. I simply hold the space.',
  },
}

/* ─── Services ──────────────────────────────────────────── */
export interface ServiceItem {
  id: string
  icon: string
  title: string
  description: string
  price: string
}

export const services: Record<Lang, { eyebrow: string; title: string; items: ServiceItem[] }> = {
  es: {
    eyebrow: 'Servicios',
    title: 'Caminos de Sanación',
    items: [
      {
        id: 'S-01',
        icon: '✦',
        title: 'Ceremonia de Sanación de Aborto',
        description: 'Un espacio sagrado para liberar, perdonar y reconectar con el alma. Ritual de despedida, meditación y canto sanador, rueda de compartir y altar de luz y amor.',
        price: '$53 · Aportación amorosa',
      },
      {
        id: 'S-02',
        icon: '◈',
        title: 'Renacer Cuántico',
        description: 'Conexión con las 3 Matrices: Tierra, Cósmica y Útero. Reconecta con tu raíz, activa tu propósito cósmico, libera bloqueos energéticos y armoniza cuerpo, mente y alma.',
        price: '$333 Early Bird · $433 Regular',
      },
      {
        id: 'S-03',
        icon: '◇',
        title: 'Sanación Energética / Reiki',
        description: 'Una práctica suave que trabaja con el campo de energía sutil del cuerpo para liberar bloqueos, restaurar el flujo y activar tu capacidad innata de plenitud.',
        price: 'A consultar',
      },
      {
        id: 'S-04',
        icon: '⟡',
        title: 'Meditación y Canto Sanador',
        description: 'Experiencias inmersivas de sonido sagrado usando cuencos de cristal, canto sagrado y respiración que disuelven la tensión y sintonizan el sistema nervioso.',
        price: 'A consultar',
      },
      {
        id: 'S-05',
        icon: '◎',
        title: 'Alineación de Chakras',
        description: 'Una sesión holística que mapea los siete centros de energía del cuerpo — identificando dónde la fuerza vital está bloqueada y restaurando la columna luminosa de tu ser.',
        price: 'A consultar',
      },
      {
        id: 'S-06',
        icon: '☽',
        title: 'Orientación del Alma',
        description: 'Sesiones individuales que combinan lectura intuitiva, sanación ancestral y conversación sagrada para ayudarte a navegar los umbrales de la vida con claridad.',
        price: 'A consultar',
      },
    ],
  },
  en: {
    eyebrow: 'Services',
    title: 'Paths of Healing',
    items: [
      {
        id: 'S-01',
        icon: '✦',
        title: 'Abortion Healing Ceremony',
        description: 'A sacred space to release, forgive, and reconnect with the soul. Farewell ritual, meditation and healing chant, sharing circle, and altar of light and love.',
        price: '$53 · Loving contribution',
      },
      {
        id: 'S-02',
        icon: '◈',
        title: 'Quantum Rebirth',
        description: 'Connection with the 3 Matrices: Earth, Cosmic and Womb. Reconnect with your roots, activate your cosmic purpose, release energetic blocks, and harmonize body, mind and soul.',
        price: '$333 Early Bird · $433 Regular',
      },
      {
        id: 'S-03',
        icon: '◇',
        title: 'Energy Healing / Reiki',
        description: "A gentle practice working with the body's subtle energy field to release blockages, restore flow, and activate your innate capacity for wholeness.",
        price: 'By consultation',
      },
      {
        id: 'S-04',
        icon: '⟡',
        title: 'Meditation & Healing Chant',
        description: 'Immersive sacred sound experiences using crystal bowls, sacred chant and breathwork that dissolve tension and attune the nervous system to deep presence.',
        price: 'By consultation',
      },
      {
        id: 'S-05',
        icon: '◎',
        title: 'Chakra Alignment',
        description: "A holistic session mapping the body's seven energy centers — identifying where vital force is blocked and restoring the luminous column of your being.",
        price: 'By consultation',
      },
      {
        id: 'S-06',
        icon: '☽',
        title: 'Soul Guidance',
        description: "One-on-one sessions blending intuitive reading, ancestral healing, and sacred conversation to help you navigate life's thresholds with clarity and trust.",
        price: 'By consultation',
      },
    ],
  },
}

/* ─── Events ─────────────────────────────────────────────── */
export interface EventItem {
  id: string
  title: string
  subtitle: string
  date: string
  price: string
  includes: string[]
  cta: string
  time?: string
  location?: string
  matrices?: string
  format?: string
  deposit?: string
}

export const events: Record<Lang, { eyebrow: string; title: string; items: EventItem[] }> = {
  es: {
    eyebrow: 'Eventos',
    title: 'Próximas Ceremonias',
    items: [
      {
        id: 'E-01',
        title: 'Ceremonia de Sanación de Aborto',
        subtitle: 'Honrando y Sanando con Amor',
        date: '1 de marzo',
        time: '11:00 AM',
        location: 'Salón Nadia · 121 Lewis St N, Monroe WA 98272',
        price: '$53 — Aportación amorosa',
        includes: ['Ritual de Despedida', 'Meditación y Canto Sanador', 'Rueda de Compartir', 'Altar de Luz y Amor'],
        cta: 'Reservar Lugar',
      },
      {
        id: 'E-02',
        title: '"Renacer Cuántico"',
        subtitle: 'Conexión con las 3 Matrices',
        matrices: 'Tierra · Cósmica · Útero',
        date: 'Abril 17 y 18',
        format: 'Retiro mixto en cabaña · Experiencia inmersiva',
        price: '$333 Early Bird · $433 Regular',
        deposit: '$100 para reservar · Cupo limitado',
        includes: ['Reconecta con tu raíz', 'Activa tu propósito cósmico', 'Libera bloqueos energéticos', 'Armoniza cuerpo, mente y alma'],
        cta: 'Reservar Lugar',
      },
    ],
  },
  en: {
    eyebrow: 'Events',
    title: 'Upcoming Ceremonies',
    items: [
      {
        id: 'E-01',
        title: 'Abortion Healing Ceremony',
        subtitle: 'Honoring and Healing with Love',
        date: 'March 1st',
        time: '11:00 AM',
        location: 'Salón Nadia · 121 Lewis St N, Monroe WA 98272',
        price: '$53 — Loving contribution',
        includes: ['Farewell Ritual', 'Meditation & Healing Chant', 'Sharing Circle', 'Altar of Light and Love'],
        cta: 'Reserve Your Spot',
      },
      {
        id: 'E-02',
        title: '"Quantum Rebirth"',
        subtitle: 'Connection with the 3 Matrices',
        matrices: 'Earth · Cosmic · Womb',
        date: 'April 17 & 18',
        format: 'Mixed cabin retreat · Immersive experience',
        price: '$333 Early Bird · $433 Regular',
        deposit: '$100 to reserve · Limited spots',
        includes: ['Reconnect with your roots', 'Activate your cosmic purpose', 'Release energetic blocks', 'Harmonize body, mind and soul'],
        cta: 'Reserve Your Spot',
      },
    ],
  },
}

/* ─── Contact ─────────────────────────────────────────────── */
export const contact: Record<Lang, {
  eyebrow: string
  title: string
  subtitle: string
  whatsappLabel: string
  phone: string
  location: string
  tiktok: string
  form: { name: string; email: string; message: string; submit: string }
}> = {
  es: {
    eyebrow: 'Contacto',
    title: 'Te recibo exactamente como eres',
    subtitle: 'Con amor, te acompañamos en tu proceso de sanación',
    whatsappLabel: 'WhatsApp · Llamar',
    phone: '425-343-9538',
    location: 'Monroe, Washington 98272',
    tiktok: '@nebulacosmica0',
    form: { name: 'Tu nombre', email: 'Tu correo', message: 'Tu mensaje', submit: 'Enviar Mensaje' },
  },
  en: {
    eyebrow: 'Contact',
    title: 'I receive you exactly as you are',
    subtitle: 'With love, we accompany you in your healing process',
    whatsappLabel: 'WhatsApp · Call',
    phone: '425-343-9538',
    location: 'Monroe, Washington 98272',
    tiktok: '@nebulacosmica0',
    form: { name: 'Your name', email: 'Your email', message: 'Your message', submit: 'Send Message' },
  },
}

/* ─── Footer ──────────────────────────────────────────────── */
export const footer: Record<Lang, { tagline: string; location: string; rights: string }> = {
  es: {
    tagline: 'Sanación · Ceremonia · Transformación',
    location: 'Monroe, Washington 98272',
    rights: '© 2026 Nebula Cósmica · Todos los derechos reservados',
  },
  en: {
    tagline: 'Healing · Ceremony · Transformation',
    location: 'Monroe, Washington 98272',
    rights: '© 2026 Nebula Cósmica · All rights reserved',
  },
}
