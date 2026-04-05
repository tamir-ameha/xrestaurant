'use client';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, 'change', (v) => {
    // Only show Navbar after scrolling past the 600vh Hero section
    // (We subtract 80px so it slides in slightly before the next section)
    if (typeof window !== 'undefined') {
      const heroHeight = window.innerHeight * 6;
      setScrolled(v > heroHeight - 80);
    }
  });

  return (
    <motion.nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 64px', height: '88px',
        backgroundColor: scrolled ? 'rgba(5,5,5,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(249,115,22,0.15)' : '1px solid transparent',
        opacity: scrolled ? 1 : 0,
        pointerEvents: scrolled ? 'auto' : 'none',
        transform: scrolled ? 'translateY(0)' : 'translateY(-100%)',
        transition: 'opacity 0.4s ease, transform 0.4s ease, background-color 0.4s ease, backdrop-filter 0.4s ease, border-color 0.4s ease',
      }}
    >
      {/* Logo */}
      <Link href="/" style={{
        color: '#F97316', fontWeight: 800, fontSize: '20px',
        letterSpacing: '0.18em', textTransform: 'uppercase', textDecoration: 'none',
      }}>
        Ember &amp; Crust
      </Link>

      {/* Nav Links */}
      <div style={{ display: 'flex', gap: '48px' }}>
        {['#menu', '#about', '#contact'].map((href, i) => (
          <Link key={i} href={href} style={{
            color: 'rgba(255,255,255,0.75)', textDecoration: 'none',
            fontSize: '12px', letterSpacing: '0.2em', textTransform: 'uppercase',
            transition: 'color 0.2s',
          }}
            onMouseEnter={e => (e.currentTarget.style.color = '#F97316')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.75)')}
          >
            {['Menu', 'About', 'Contact'][i]}
          </Link>
        ))}
      </div>

      {/* CTA */}
      <Link href="#contact" style={{
        padding: '12px 28px',
        border: '1px solid #F97316', color: '#F97316',
        textDecoration: 'none', fontSize: '11px',
        letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 600,
        transition: 'background-color 0.3s, color 0.3s',
      }}
        onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#F97316'; e.currentTarget.style.color = '#050505'; }}
        onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#F97316'; }}
      >
        Reserve
      </Link>
    </motion.nav>
  );
}
