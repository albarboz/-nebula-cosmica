import { motion } from 'framer-motion'
import { useLang } from '../../context/LanguageContext'
import { services as servicesContent } from '../../data/content'

const cardVariant = {
  hidden: { opacity: 0, y: 36 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
}

export default function Services() {
  const { lang } = useLang()
  const t = servicesContent[lang]

  return (
    <section id="services" style={{ background: 'var(--deep)', position: 'relative' }}>
      {/* Soft background glow */}
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '80vw',
          height: '400px',
          background: 'radial-gradient(ellipse, rgba(123,79,160,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="section-inner">
        {/* Header */}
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

        {/* Grid */}
        <motion.div
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {t.items.map(service => (
            <motion.div
              key={service.id}
              variants={cardVariant}
              className="card"
              style={{ position: 'relative', overflow: 'hidden' }}
            >
              {/* Corner accent */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: '60px',
                  height: '60px',
                  background: 'linear-gradient(225deg, rgba(192,96,144,0.12) 0%, transparent 60%)',
                  pointerEvents: 'none',
                }}
              />

              {/* Icon */}
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.8rem',
                  color: 'var(--rose-gold)',
                  marginBottom: '1.25rem',
                  opacity: 0.8,
                }}
              >
                {service.icon}
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontStyle: 'italic',
                  fontSize: '1.3rem',
                  color: 'var(--rose-light)',
                  marginBottom: '0.9rem',
                  lineHeight: 1.3,
                }}
              >
                {service.title}
              </h3>

              <p
                style={{
                  fontSize: '0.875rem',
                  color: 'var(--text-dim)',
                  lineHeight: 1.75,
                  marginBottom: '1.25rem',
                }}
              >
                {service.description}
              </p>

              <div
                style={{
                  paddingTop: '1rem',
                  borderTop: '1px solid rgba(212,149,106,0.12)',
                  fontFamily: 'var(--font-label)',
                  fontSize: '0.65rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--rose-gold)',
                }}
              >
                {service.price}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          style={{ textAlign: 'center', marginTop: '3.5rem' }}
        >
          <a href="#contact" className="btn-outline">
            {lang === 'es' ? 'Consultar' : 'Inquire'}
          </a>
        </motion.div>
      </div>
    </section>
  )
}
