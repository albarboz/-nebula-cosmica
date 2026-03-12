import { motion } from 'framer-motion'
import { useLang } from '../../context/LanguageContext'
import { about as aboutContent } from '../../data/content'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
}

export default function About() {
  const { lang } = useLang()
  const t = aboutContent[lang]

  return (
    <section
      id="about"
      style={{ background: 'var(--mid-purple)', position: 'relative', overflow: 'hidden' }}
    >
      {/* Radial accent */}
      <div
        style={{
          position: 'absolute',
          top: '-20%',
          right: '-10%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(123,79,160,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="section-inner">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '5rem',
            alignItems: 'center',
          }}
          className="about-grid"
        >
          {/* Left — Sacred geometry accent */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '380px',
            }}
          >
            {/* Outer glow pulse */}
            <motion.div
              animate={{ opacity: [0.08, 0.18, 0.08], scale: [1, 1.04, 1] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                width: '380px',
                height: '380px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(123,79,160,0.25) 0%, transparent 70%)',
              }}
            />

            {/* Concentric rings — 5 rings, alternating colors */}
            {[1, 0.80, 0.60, 0.42, 0.26].map((scale, i) => (
              <motion.div
                key={i}
                animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
                transition={{ duration: 55 + i * 22, repeat: Infinity, ease: 'linear' }}
                style={{
                  position: 'absolute',
                  width: `${scale * 340}px`,
                  height: `${scale * 340}px`,
                  border: `1px solid rgba(${
                    i === 1 ? '192,96,144' : i === 3 ? '160,112,200' : '212,149,106'
                  },${0.22 - i * 0.03})`,
                  borderRadius: '50%',
                }}
              />
            ))}

            {/* Rotating hexagram SVG */}
            <motion.svg
              animate={{ rotate: 360 }}
              transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
              viewBox="-1 -1 2 2"
              width="200"
              height="200"
              style={{ position: 'absolute', opacity: 0.22 }}
            >
              {/* Triangle 1 */}
              <polygon
                points="0,-0.85 0.74,0.42 -0.74,0.42"
                fill="none"
                stroke="rgb(212,149,106)"
                strokeWidth="0.04"
              />
              {/* Triangle 2 (inverted) */}
              <polygon
                points="0,0.85 0.74,-0.42 -0.74,-0.42"
                fill="none"
                stroke="rgb(192,96,144)"
                strokeWidth="0.04"
              />
              {/* Inner hexagon */}
              <polygon
                points="0,-0.48 0.42,-0.24 0.42,0.24 0,0.48 -0.42,0.24 -0.42,-0.24"
                fill="none"
                stroke="rgb(160,112,200)"
                strokeWidth="0.025"
              />
            </motion.svg>

            {/* Dot ring */}
            <motion.svg
              animate={{ rotate: -360 }}
              transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
              viewBox="-1 -1 2 2"
              width="280"
              height="280"
              style={{ position: 'absolute', opacity: 0.35 }}
            >
              {Array.from({ length: 12 }, (_, i) => {
                const a = (i / 12) * Math.PI * 2 - Math.PI / 2
                return (
                  <circle
                    key={i}
                    cx={Math.cos(a) * 0.88}
                    cy={Math.sin(a) * 0.88}
                    r="0.04"
                    fill={i % 3 === 0 ? 'rgb(212,149,106)' : i % 3 === 1 ? 'rgb(192,96,144)' : 'rgb(160,112,200)'}
                  />
                )
              })}
            </motion.svg>

            {/* Center symbol */}
            <motion.div
              animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                fontFamily: 'var(--font-display)',
                fontSize: '4.5rem',
                color: 'var(--rose-gold)',
                userSelect: 'none',
                textShadow: '0 0 30px rgba(212,149,106,0.6)',
              }}
            >
              ✦
            </motion.div>
          </motion.div>

          {/* Right — Text */}
          <motion.div
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
          >
            <motion.span variants={fadeUp} className="eyebrow">
              {t.eyebrow}
            </motion.span>

            <motion.h2
              variants={fadeUp}
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontWeight: 300,
                fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
                color: 'var(--rose-light)',
                marginBottom: '2rem',
                lineHeight: 1.25,
              }}
            >
              {t.title}
            </motion.h2>

            {t.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                variants={fadeUp}
                style={{
                  color: 'var(--text-dim)',
                  fontSize: '0.95rem',
                  marginBottom: '1.1rem',
                  lineHeight: 1.8,
                }}
              >
                {p}
              </motion.p>
            ))}

            {/* Closing invocation */}
            <motion.p
              variants={fadeUp}
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: '1.05rem',
                color: 'var(--rose-gold)',
                marginTop: '2rem',
                lineHeight: 1.6,
                opacity: 0.85,
              }}
            >
              {t.closing}
            </motion.p>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  )
}
