'use client';
import { useRef, useEffect, useState } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

const FRAME_COUNT = 120;

// Build frame paths once outside component (no re-creation on re-renders)
const FRAME_PATHS = Array.from({ length: FRAME_COUNT }, (_, i) =>
  `/hero/sequence1/ezgif-frame-${String(i + 1).padStart(3, '0')}.jpg`
);

export default function HeroScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Preload images imperatively into a ref so the array never changes identity
  useEffect(() => {
    let count = 0;
    const imgs: HTMLImageElement[] = [];

    FRAME_PATHS.forEach((src, i) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        count++;
        if (count === FRAME_COUNT) {
          imagesRef.current = imgs;
          setLoaded(true);
          // Draw first frame immediately once loaded
          drawFrame(0, imgs);
        }
      };
      imgs[i] = img;
    });
  }, []);

  function drawFrame(idx: number, imgs?: HTMLImageElement[]) {
    const imageArray = imgs ?? imagesRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const img = imageArray[idx];
    if (!ctx || !canvas || !img?.naturalWidth) return;

    const W = canvas.width;
    const H = canvas.height;
    const scale = Math.max(W / img.naturalWidth, H / img.naturalHeight);
    const x = (W - img.naturalWidth * scale) / 2;
    const y = (H - img.naturalHeight * scale) / 2;
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(img, x, y, img.naturalWidth * scale, img.naturalHeight * scale);
  }

  // Resize canvas to viewport on mount and window resize
  useEffect(() => {
    function resize() {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Redraw current frame after resize
      if (loaded) {
        const currentProgress = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight));
        const idx = Math.round(currentProgress * (FRAME_COUNT - 1));
        drawFrame(Math.min(idx, FRAME_COUNT - 1));
      }
    }
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [loaded]);

  // Hook scroll to canvas frame drawing
  const { scrollYProgress } = useScroll({ target: containerRef });

  useEffect(() => {
    if (!loaded) return;
    const unsubscribe = scrollYProgress.on('change', (p) => {
      const idx = Math.min(Math.round(p * (FRAME_COUNT - 1)), FRAME_COUNT - 1);
      drawFrame(idx);
    });
    return unsubscribe;
  }, [loaded, scrollYProgress]);

  // Text overlay transforms
  const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.25], [1, 1, 0]);
  const y1      = useTransform(scrollYProgress, [0, 0.25], [0, -60]);

  const opacity2 = useTransform(scrollYProgress, [0.3, 0.45, 0.62], [0, 1, 0]);
  const y2       = useTransform(scrollYProgress, [0.3, 0.45, 0.62], [40, 0, -40]);

  const opacity3 = useTransform(scrollYProgress, [0.70, 0.82, 1], [0, 1, 1]);
  const scale3   = useTransform(scrollYProgress, [0.70, 0.82], [0.92, 1]);

  return (
    <section ref={containerRef} style={{ height: '600vh' }} className="relative">
      <div className="sticky top-0 h-screen w-full overflow-hidden" style={{ backgroundColor: '#050505' }}>

        {/* Loading indicator */}
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center z-20" style={{ backgroundColor: '#050505' }}>
            <p style={{ color: '#F97316', letterSpacing: '0.3em', fontSize: '12px', textTransform: 'uppercase' }}>
              Loading experience...
            </p>
          </div>
        )}

        {/* Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* Vignette overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, transparent 40%, transparent 60%, rgba(0,0,0,0.65) 100%)',
            zIndex: 5,
          }}
        />

        {/* Overlay 1 — Restaurant Name */}
        <motion.div
          style={{ opacity: opacity1, y: y1, zIndex: 10 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
        >
          <p style={{
            color: '#F97316', fontSize: '11px', letterSpacing: '0.38em',
            textTransform: 'uppercase', marginBottom: '24px',
            fontWeight: 600, textShadow: '0 2px 10px rgba(0,0,0,0.5)'
          }}>
            Est. 2024 · Fine Dining
          </p>
          <h1 style={{
            color: '#fff', fontSize: 'clamp(60px, 10vw, 110px)',
            fontWeight: 900, lineHeight: 1, letterSpacing: '-0.02em',
            textShadow: '0 4px 30px rgba(0,0,0,0.6)'
          }}>
            EMBER<br />&amp; CRUST
          </h1>
          <p style={{
            marginTop: '28px', color: 'rgba(255,255,255,0.85)',
            fontSize: 'clamp(14px, 2vw, 22px)', letterSpacing: '0.2em',
            fontWeight: 300, textShadow: '0 2px 10px rgba(0,0,0,0.5)'
          }}>
            Experience the Taste of Perfection
          </p>
        </motion.div>

        {/* Overlay 2 — Tagline */}
        <motion.div
          style={{
            opacity: opacity2, y: y2, zIndex: 10,
            position: 'absolute', inset: 0,
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'flex-end',
            textAlign: 'center',
            paddingBottom: '160px', paddingLeft: '24px', paddingRight: '24px',
          }}
        >
          <p style={{
            color: '#fff', fontSize: 'clamp(24px, 4vw, 54px)',
            fontStyle: 'italic', fontWeight: 300, letterSpacing: '0.02em',
            maxWidth: '800px', textShadow: '0 4px 20px rgba(0,0,0,0.7)'
          }}>
            &quot;Crafted with fire.<br />Seasoned with soul.&quot;
          </p>
        </motion.div>

        {/* Overlay 3 — CTA */}
        <motion.div
          style={{ opacity: opacity3, scale: scale3, zIndex: 10 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
        >
          <p style={{
            color: '#F97316', fontSize: '11px', letterSpacing: '0.35em',
            textTransform: 'uppercase', fontWeight: 600, marginBottom: '20px'
          }}>
            Now Accepting Reservations
          </p>
          <h2 style={{
            color: '#fff', fontSize: 'clamp(36px, 6vw, 72px)',
            fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '44px',
            textShadow: '0 4px 30px rgba(0,0,0,0.6)'
          }}>
            Enjoy Our Signature Meals
          </h2>
          <motion.a
            href="#menu"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-block',
              padding: '18px 48px',
              backgroundColor: '#F97316',
              color: '#050505',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              textDecoration: 'none',
            }}
          >
            Explore Our Menu →
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
}
