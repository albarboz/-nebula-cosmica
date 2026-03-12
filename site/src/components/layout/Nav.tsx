import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useLang } from '../../context/LanguageContext'
import { nav as navContent } from '../../data/content'

export default function Nav() {
  const { lang, toggle } = useLang()
  const t = navContent[lang]

  const { scrollY } = useScroll()
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 1])

  const [menuOpen, setMenuOpen] = useState(false)

  // Close menu on scroll
  useEffect(() => {
    const unsub = scrollY.on('change', () => setMenuOpen(false))
    return () => unsub()
  }, [scrollY])

  return (
    <motion.header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '1.25rem 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      {/* Backdrop */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'var(--deep-purple)',
          borderBottom: '1px solid rgba(212,149,106,0.12)',
          opacity: bgOpacity,
          backdropFilter: 'blur(12px)',
          zIndex: -1,
        }}
      />

      {/* Wordmark */}
      <a
        href="#hero"
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 300,
          fontStyle: 'italic',
          fontSize: '1.25rem',
          color: 'var(--rose-gold)',
          textDecoration: 'none',
          letterSpacing: '0.05em',
        }}
      >
        Nebula Cósmica
      </a>

      {/* Desktop links */}
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '2.5rem',
        }}
        className="desktop-nav"
      >
        {t.links.map(link => (
          <a
            key={link.href}
            href={link.href}
            style={{
              fontFamily: 'var(--font-label)',
              fontWeight: 300,
              fontSize: '0.65rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--text-dim)',
              textDecoration: 'none',
              transition: 'color var(--transition)',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--rose-gold)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-dim)')}
          >
            {link.label}
          </a>
        ))}

        {/* Language toggle */}
        <button
          onClick={toggle}
          style={{
            background: 'none',
            border: '1px solid rgba(212,149,106,0.35)',
            color: 'var(--rose-gold)',
            fontFamily: 'var(--font-label)',
            fontSize: '0.6rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            padding: '0.35rem 0.75rem',
            transition: 'border-color var(--transition), box-shadow var(--transition)',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'var(--rose-gold)'
            e.currentTarget.style.boxShadow   = 'var(--glow-rose)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'rgba(212,149,106,0.35)'
            e.currentTarget.style.boxShadow   = 'none'
          }}
        >
          {t.langToggle}
        </button>
      </nav>

      {/* Mobile hamburger */}
      <button
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(o => !o)}
        aria-label="Menu"
        style={{
          display: 'none',
          background: 'none',
          border: 'none',
          padding: '0.5rem',
          flexDirection: 'column',
          gap: '5px',
        }}
      >
        {[0, 1, 2].map(i => (
          <span
            key={i}
            style={{
              display: 'block',
              width: '22px',
              height: '1px',
              background: 'var(--rose-gold)',
              transition: 'transform 0.3s',
            }}
          />
        ))}
      </button>

      {/* Mobile dropdown */}
      <motion.div
        initial={false}
        animate={{ opacity: menuOpen ? 1 : 0, y: menuOpen ? 0 : -10 }}
        style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'var(--deep-purple)',
          borderBottom: '1px solid rgba(212,149,106,0.12)',
          padding: menuOpen ? '1.5rem 2rem' : 0,
          pointerEvents: menuOpen ? 'all' : 'none',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
        }}
      >
        {t.links.map(link => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            style={{
              fontFamily: 'var(--font-label)',
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--text-dim)',
              textDecoration: 'none',
            }}
          >
            {link.label}
          </a>
        ))}
        <button
          onClick={() => { toggle(); setMenuOpen(false) }}
          style={{
            alignSelf: 'flex-start',
            background: 'none',
            border: '1px solid rgba(212,149,106,0.35)',
            color: 'var(--rose-gold)',
            fontFamily: 'var(--font-label)',
            fontSize: '0.65rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            padding: '0.4rem 0.9rem',
          }}
        >
          {t.langToggle}
        </button>
      </motion.div>

      <style>{`
        @media (max-width: 680px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </motion.header>
  )
}
