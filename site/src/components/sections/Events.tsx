import { motion } from 'framer-motion'
import { useLang } from '../../context/LanguageContext'
import { events as eventsContent } from '../../data/content'

export default function Events() {
  const { lang } = useLang()
  const t = eventsContent[lang]

  const directions = [-60, 60]

  return (
    <section id="events" style={{ background: 'var(--mid-purple)', position: 'relative', overflow: 'hidden' }}>
      {/* Diagonal accent line */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'repeating-linear-gradient(135deg, rgba(123,79,160,0.04) 0px, rgba(123,79,160,0.04) 1px, transparent 1px, transparent 60px)',
          pointerEvents: 'none',
        }}
      />

      <div className="section-inner">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">{t.eyebrow}</span>
          <h2>{t.title}</h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: '2rem',
          }}
        >
          {t.items.map((event, i) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, x: directions[i] }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              style={{
                background: 'var(--deep-purple)',
                border: '1px solid rgba(212,149,106,0.2)',
                padding: '2.5rem',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Top gradient accent */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '2px',
                  background: 'linear-gradient(to right, transparent, var(--rose-gold), transparent)',
                }}
              />

              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontStyle: 'italic',
                  fontSize: '1.5rem',
                  color: 'var(--rose-light)',
                  marginBottom: '0.35rem',
                  lineHeight: 1.2,
                }}
              >
                {event.title}
              </h3>

              <p
                style={{
                  fontFamily: 'var(--font-label)',
                  fontSize: '0.65rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: 'var(--magenta)',
                  marginBottom: '1.5rem',
                }}
              >
                {event.subtitle}
              </p>

              {/* Meta rows */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <Row label="✦" value={event.date} />
                {event.time     && <Row label="◇" value={event.time} />}
                {event.location && <Row label="◈" value={event.location} />}
                {event.matrices && <Row label="☽" value={event.matrices} />}
                {event.format   && <Row label="◎" value={event.format} />}
                <Row
                  label={lang === 'es' ? 'Precio' : 'Price'}
                  value={event.price}
                  highlight
                />
                {event.deposit  && <Row label="◇" value={event.deposit} />}
              </div>

              {/* Includes */}
              <div style={{ marginBottom: '2rem' }}>
                <p
                  style={{
                    fontFamily: 'var(--font-label)',
                    fontSize: '0.6rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--rose-gold)',
                    marginBottom: '0.75rem',
                  }}
                >
                  {lang === 'es' ? 'Este espacio incluye' : 'This space holds'}
                </p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {event.includes.map(item => (
                    <li
                      key={item}
                      style={{
                        fontSize: '0.85rem',
                        color: 'var(--text-dim)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.6rem',
                      }}
                    >
                      <span style={{ color: 'var(--rose-gold)', fontSize: '0.5rem' }}>✦</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={`https://wa.me/14253439538?text=${encodeURIComponent(event.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                {event.cta}
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Row({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'baseline' }}>
      <span style={{ fontSize: '0.75rem', color: 'var(--rose-gold)', opacity: 0.6, flexShrink: 0 }}>{label}</span>
      <span
        style={{
          fontSize: '0.85rem',
          color: highlight ? 'var(--rose-gold)' : 'var(--text-dim)',
          fontFamily: highlight ? 'var(--font-label)' : 'var(--font-body)',
          letterSpacing: highlight ? '0.08em' : undefined,
        }}
      >
        {value}
      </span>
    </div>
  )
}
