'use client';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" style={{ backgroundColor: '#080808', padding: '112px 64px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }} viewport={{ once: true }}
        style={{ textAlign: 'center', marginBottom: '80px' }}
      >
        <p style={{ color: '#F97316', fontSize: '11px', letterSpacing: '0.4em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '16px' }}>
          Get in Touch
        </p>
        <h2 style={{ color: '#fff', fontSize: 'clamp(40px, 6vw, 64px)', fontWeight: 800, letterSpacing: '-0.02em' }}>
          Reserve &amp; Connect
        </h2>
      </motion.div>

      <div style={{
        maxWidth: '1100px', margin: '0 auto',
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px',
      }}>
        {/* Left: Info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }} viewport={{ once: true }}
          style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}
        >
          {[
            { label: 'Location', lines: ['42 Flame Street', 'Culinary District', 'Addis Ababa, ET 1000'] },
            { label: 'Contact', lines: ['+251 911 000 000', 'reservations@emberandcrust.com'] },
            { label: 'Hours', lines: ['Mon – Thu: 12pm – 10pm', 'Fri – Sun: 12pm – 11:30pm'] },
          ].map(({ label, lines }) => (
            <div key={label}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <div style={{ width: '28px', height: '1px', backgroundColor: '#F97316' }} />
                <h3 style={{ color: '#fff', fontSize: '18px', fontWeight: 600 }}>{label}</h3>
              </div>
              <div style={{ paddingLeft: '40px' }}>
                {lines.map(l => (
                  <p key={l} style={{ color: 'rgba(255,255,255,0.5)', fontSize: '15px', lineHeight: 1.9, fontWeight: 300 }}>{l}</p>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Right: Form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }} viewport={{ once: true }}
        >
          <form onSubmit={e => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
            {['Name', 'Email'].map(field => (
              <div key={field} style={{ position: 'relative' }}>
                <input
                  type={field === 'Email' ? 'email' : 'text'}
                  placeholder={field}
                  style={{
                    width: '100%', background: 'transparent',
                    border: 'none', borderBottom: '1px solid rgba(255,255,255,0.15)',
                    padding: '12px 0', color: '#fff', fontSize: '16px', fontWeight: 300,
                    outline: 'none', transition: 'border-color 0.3s',
                    fontFamily: 'inherit',
                  }}
                  onFocus={e => (e.currentTarget.style.borderBottomColor = '#F97316')}
                  onBlur={e => (e.currentTarget.style.borderBottomColor = 'rgba(255,255,255,0.15)')}
                />
              </div>
            ))}
            <div>
              <textarea
                rows={4}
                placeholder="Message"
                style={{
                  width: '100%', background: 'transparent',
                  border: 'none', borderBottom: '1px solid rgba(255,255,255,0.15)',
                  padding: '12px 0', color: '#fff', fontSize: '16px', fontWeight: 300,
                  outline: 'none', resize: 'none', fontFamily: 'inherit',
                  transition: 'border-color 0.3s',
                }}
                onFocus={e => (e.currentTarget.style.borderBottomColor = '#F97316')}
                onBlur={e => (e.currentTarget.style.borderBottomColor = 'rgba(255,255,255,0.15)')}
              />
            </div>
            <button
              type="submit"
              style={{
                alignSelf: 'flex-start',
                padding: '16px 44px',
                backgroundColor: 'transparent',
                border: '1px solid #F97316',
                color: '#F97316',
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'background-color 0.4s, color 0.4s',
                fontFamily: 'inherit',
              }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#F97316'; e.currentTarget.style.color = '#050505'; }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#F97316'; }}
            >
              Send Message →
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
