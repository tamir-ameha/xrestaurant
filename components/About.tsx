'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" style={{ backgroundColor: '#0a0a0a', padding: '112px 64px', overflow: 'hidden', position: 'relative' }}>

      {/* Background glow */}
      <div style={{
        position: 'absolute', top: '50%', left: '-100px',
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(249,115,22,0.06) 0%, transparent 70%)',
        transform: 'translateY(-50%)', pointerEvents: 'none', borderRadius: '50%',
      }} />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }} viewport={{ once: true }}
        style={{ textAlign: 'center', marginBottom: '80px', position: 'relative', zIndex: 1 }}
      >
        <p style={{ color: '#F97316', fontSize: '11px', letterSpacing: '0.4em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '16px' }}>
          Our Story
        </p>
        <h2 style={{ color: '#fff', fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
          Born from Passion.<br />
          <span style={{ color: '#F97316', fontStyle: 'italic', fontWeight: 400 }}>Fired with Purpose.</span>
        </h2>
      </motion.div>

      {/* Two-column layout */}
      <div style={{
        maxWidth: '1280px', margin: '0 auto',
        display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '80px', alignItems: 'center', position: 'relative', zIndex: 1,
      }}>

        {/* Left: Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }} viewport={{ once: true }}
          style={{ position: 'relative', height: '600px', overflow: 'hidden', borderRadius: '4px' }}
        >
          <Image
            src="/images/restaurant-interior.png"
            alt="Ember & Crust restaurant interior"
            fill
            style={{ objectFit: 'cover' }}
          />
          <div style={{
            position: 'absolute', left: 0, bottom: 0, width: '4px', height: '60%',
            backgroundColor: '#F97316',
          }} />
        </motion.div>

        {/* Right: Text */}
        <motion.div
          initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }} viewport={{ once: true }}
          style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}
        >
          <div style={{ width: '48px', height: '2px', backgroundColor: '#F97316' }} />

          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '20px', lineHeight: 1.8, fontWeight: 300, borderLeft: '2px solid rgba(249,115,22,0.4)', paddingLeft: '24px' }}>
            At <strong style={{ color: '#F97316', fontWeight: 600 }}>Ember &amp; Crust</strong>, we believe that great food is more than sustenance — it's an experience.
          </p>

          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '16px', lineHeight: 1.9, fontWeight: 300 }}>
            Founded in the heart of the city, our kitchen is a theater where flame meets flavor and tradition dances with innovation. Every ingredient is sourced with intention. Every dish is plated with pride.
          </p>

          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '16px', lineHeight: 1.9, fontWeight: 300 }}>
            Our chefs have trained across three continents — bringing global techniques to a deeply local table. Whether it's your first visit or your hundredth, we promise an evening you won't forget.
          </p>

          {/* Stats */}
          <div style={{
            display: 'flex', gap: '48px', marginTop: '16px',
            paddingTop: '32px', borderTop: '1px solid rgba(255,255,255,0.08)',
          }}>
            {[['12+', 'Years of Craft'], ['40k+', 'Happy Guests'], ['3★', 'Award Winning']].map(([num, label]) => (
              <div key={label}>
                <p style={{ color: '#F97316', fontSize: '42px', fontWeight: 700, lineHeight: 1 }}>{num}</p>
                <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', marginTop: '6px' }}>{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
