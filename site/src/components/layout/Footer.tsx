import { useLang } from '../../context/LanguageContext'
import { footer as footerContent } from '../../data/content'

export default function Footer() {
  const { lang } = useLang()
  const t = footerContent[lang]

  return (
    <footer
      style={{
        background: 'var(--deep-purple)',
        borderTop: '1px solid rgba(212,149,106,0.12)',
        padding: '3rem 2rem',
        textAlign: 'center',
      }}
    >
      <p
        style={{
          fontFamily: 'var(--font-display)',
          fontStyle: 'italic',
          fontSize: '1.4rem',
          color: 'var(--rose-gold)',
          marginBottom: '0.75rem',
        }}
      >
        Nebula Cósmica
      </p>
      <p
        style={{
          fontFamily: 'var(--font-label)',
          fontSize: '0.65rem',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: 'var(--text-dim)',
          marginBottom: '0.5rem',
        }}
      >
        {t.tagline}
      </p>
      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.8rem',
          color: 'var(--text-dim)',
          marginBottom: '1.5rem',
        }}
      >
        {t.location}
      </p>

      {/* Gem divider */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          maxWidth: '300px',
          margin: '0 auto 1.5rem',
        }}
      >
        <div style={{ flex: 1, height: '1px', background: 'rgba(212,149,106,0.2)' }} />
        <div
          style={{
            width: '6px',
            height: '6px',
            background: 'var(--rose-gold)',
            transform: 'rotate(45deg)',
            opacity: 0.6,
          }}
        />
        <div style={{ flex: 1, height: '1px', background: 'rgba(212,149,106,0.2)' }} />
      </div>

      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.75rem',
          color: 'var(--text-dim)',
          opacity: 0.6,
        }}
      >
        {t.rights}
      </p>
    </footer>
  )
}
