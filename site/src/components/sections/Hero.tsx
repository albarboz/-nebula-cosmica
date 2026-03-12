import { motion } from 'framer-motion'
import MandalaCanvas from '../ui/MandalaCanvas'
import ParticleField from '../ui/ParticleField'
import { useLang } from '../../context/LanguageContext'
import { hero as heroContent } from '../../data/content'

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.4 } },
}

const item = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const { lang } = useLang()
  const t = heroContent[lang]

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: [
          'radial-gradient(ellipse 100% 80% at 50% 35%, #1c0d35 0%, #05020b 100%)',
          'radial-gradient(ellipse  60% 40% at 20% 10%, rgba(123,79,160,0.12) 0%, transparent 70%)',
          'radial-gradient(ellipse  50% 40% at 80% 90%, rgba(192,96,144,0.09) 0%, transparent 70%)',
        ].join(', '),
      }}
    >
      {/* Stars */}
      <ParticleField />

      {/* Aurora nebula cloud — slow breathing animation */}
      <motion.div
        animate={{
          scale:   [1, 1.08, 0.96, 1],
          opacity: [0.55, 0.80, 0.45, 0.55],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          inset: '-12%',
          background: [
            'radial-gradient(ellipse 55% 50% at 22% 28%, rgba(123,79,160,0.16) 0%, transparent 60%)',
            'radial-gradient(ellipse 50% 55% at 78% 72%, rgba(192,96,144,0.13) 0%, transparent 60%)',
            'radial-gradient(ellipse 40% 40% at 50% 50%, rgba(160,112,200,0.06) 0%, transparent 70%)',
          ].join(', '),
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Second aurora layer — offset timing */}
      <motion.div
        animate={{
          scale:   [1.05, 0.98, 1.10, 1.05],
          opacity: [0.40, 0.65, 0.35, 0.40],
        }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut', delay: 6 }}
        style={{
          position: 'absolute',
          inset: '-12%',
          background: [
            'radial-gradient(ellipse 45% 60% at 70% 20%, rgba(192,96,144,0.11) 0%, transparent 60%)',
            'radial-gradient(ellipse 60% 40% at 30% 80%, rgba(123,79,160,0.10) 0%, transparent 60%)',
          ].join(', '),
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Mandala */}
      <MandalaCanvas />

      {/* Gradient vignette — pulls edges to deep dark */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 55% 65% at 50% 50%, transparent 38%, #05020b 100%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Content */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          padding: '0 1.5rem',
          maxWidth: '760px',
        }}
      >
        <motion.span variants={item} className="eyebrow">
          {t.eyebrow}
        </motion.span>

        <motion.h1
          variants={item}
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontWeight: 300,
            fontSize: 'clamp(3.2rem, 10vw, 6.5rem)',
            color: 'var(--rose-light)',
            lineHeight: 1.05,
            marginBottom: '1rem',
            textShadow: '0 0 60px rgba(212,149,106,0.25)',
          }}
        >
          {t.title}
        </motion.h1>

        {/* <motion.p
          variants={item}
          style={{
            fontFamily: 'var(--font-label)',
            fontSize: 'clamp(0.65rem, 1.5vw, 0.8rem)',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'var(--magenta)',
            // marginBottom: '1.5rem',
            marginTop: '2.5rem'
          }}
        >
          {t.subtitle}
        </motion.p> */}

        <motion.p
          variants={item}
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: 'clamp(1.1rem, 2.5vw, 1.45rem)',
            color: 'var(--text-dim)',
            maxWidth: '520px',
            margin: '0 auto 2.5rem',
            lineHeight: 1.6,
          }}
        >
          {t.tagline}
        </motion.p>

        <motion.div
          variants={item}
          style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <a href="#services" className="btn-primary">
            {t.cta}
          </a>
          <a href="#events" className="btn-outline">
            {t.ctaSecondary}
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1.2 }}
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.4rem',
        }}
      >
        <motion.div
          animate={{ y: [0, 10, 0], opacity: [0.6, 1, 0.6] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          style={{
            width: '1px',
            height: '48px',
            background: 'linear-gradient(to bottom, transparent, var(--rose-gold), transparent)',
          }}
        />
        <motion.div
          animate={{ boxShadow: [
            '0 0 6px rgba(212,149,106,0.5)',
            '0 0 16px rgba(212,149,106,0.9), 0 0 28px rgba(192,96,144,0.4)',
            '0 0 6px rgba(212,149,106,0.5)',
          ]}}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          style={{
            width: '6px',
            height: '6px',
            background: 'var(--rose-gold)',
            transform: 'rotate(45deg)',
          }}
        />
      </motion.div>
    </section>
  )
}
