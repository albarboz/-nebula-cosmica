import { motion } from 'framer-motion'
import { useState, type FormEvent } from 'react'
import { useLang } from '../../context/LanguageContext'
import { contact as contactContent } from '../../data/content'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

export default function Contact() {
  const { lang } = useLang()
  const t = contactContent[lang]

  const [sent, setSent] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Connect Formspree: set action="https://formspree.io/f/YOUR_ID" method="POST"
    // and remove the preventDefault to enable real submissions.
    setSent(true)
  }

  return (
    <section id="contact" style={{ background: 'var(--deep)', position: 'relative', overflow: 'hidden' }}>
      {/* Top glow */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '60vw',
          height: '300px',
          background: 'radial-gradient(ellipse, rgba(192,96,144,0.07) 0%, transparent 70%)',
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
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontSize: '1.1rem',
              color: 'var(--text-dim)',
              marginTop: '0.75rem',
            }}
          >
            {t.subtitle}
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '4rem',
            alignItems: 'start',
          }}
          className="contact-grid"
        >
          {/* Left — Info */}
          <motion.div
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <motion.div variants={fadeUp}>
              <ContactRow
                icon="◈"
                label={t.whatsappLabel}
                value={t.phone}
                href={`https://wa.me/14253439538`}
              />
            </motion.div>
            <motion.div variants={fadeUp}>
              <ContactRow
                icon="◎"
                label={lang === 'es' ? 'Ubicación' : 'Location'}
                value={t.location}
              />
            </motion.div>
            <motion.div variants={fadeUp}>
              <ContactRow
                icon="☽"
                label="TikTok"
                value={t.tiktok}
                href="https://tiktok.com/@nebulacosmica0"
              />
            </motion.div>

            {/* WhatsApp CTA */}
            <motion.a
              variants={fadeUp}
              href="https://wa.me/14253439538"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}
            >
              LLama
            </motion.a>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  textAlign: 'center',
                  padding: '3rem 2rem',
                  border: '1px solid rgba(212,149,106,0.2)',
                  background: 'var(--mid-purple)',
                }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>✦</div>
                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontStyle: 'italic',
                    fontSize: '1.3rem',
                    color: 'var(--rose-light)',
                  }}
                >
                  {lang === 'es' ? 'Gracias por escribir.' : 'Thank you for reaching out.'}
                </p>
                <p style={{ color: 'var(--text-dim)', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                  {lang === 'es'
                    ? 'Te responderé con amor muy pronto.'
                    : 'I will respond with love very soon.'}
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
              >
                <div className="form-field">
                  <label className="form-label">{t.form.name}</label>
                  <input
                    name="name"
                    type="text"
                    placeholder={t.form.name}
                    required
                    className="form-input"
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">{t.form.email}</label>
                  <input
                    name="email"
                    type="email"
                    placeholder={t.form.email}
                    required
                    className="form-input"
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">{t.form.message}</label>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder={t.form.message}
                    required
                    className="form-textarea"
                  />
                </div>
                <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start' }}>
                  {t.form.submit}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  )
}

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: string
  label: string
  value: string
  href?: string
}) {
  const content = (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
      <span style={{ fontSize: '1rem', color: 'var(--rose-gold)', lineHeight: 1.4, opacity: 0.7, fontFamily: 'var(--font-display)' }}>{icon}</span>
      <div>
        <p
          style={{
            fontFamily: 'var(--font-label)',
            fontSize: '0.6rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--rose-gold)',
            marginBottom: '0.2rem',
          }}
        >
          {label}
        </p>
        <p style={{ fontSize: '0.95rem', color: 'var(--text)', lineHeight: 1.5 }}>{value}</p>
      </div>
    </div>
  )

  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{ textDecoration: 'none', display: 'block' }}
    >
      {content}
    </a>
  ) : (
    <div>{content}</div>
  )
}
