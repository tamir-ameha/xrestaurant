'use client';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{
      backgroundColor: '#020202',
      padding: '96px 64px 40px',
      borderTop: '1px solid rgba(249,115,22,0.2)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Top shimmer accent */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent 0%, #F97316 50%, transparent 100%)',
        opacity: 0.6,
      }} />

      <div style={{
        maxWidth: '1280px', margin: '0 auto',
        display: 'grid', gridTemplateColumns: '320px 1fr',
        gap: '80px', marginBottom: '80px',
      }}>
        {/* Brand */}
        <div>
          <h3 style={{
            color: '#F97316', fontSize: '22px', fontWeight: 800,
            letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '20px',
          }}>
            EMBER &amp; CRUST
          </h3>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '14px', lineHeight: 1.8, fontWeight: 300, maxWidth: '260px' }}>
            A premium cinematic dining experience crafted for those who seek the extraordinary in every bite. Where flame meets flavor.
          </p>
        </div>

        {/* Links Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '48px' }}>
          {/* Explore */}
          <div>
            <p style={{ color: '#fff', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700, marginBottom: '24px' }}>Explore</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[['#about', 'Our Story'], ['#menu', 'The Menu'], ['#', 'Private Dining'], ['#', 'Events']].map(([href, label]) => (
                <li key={label}>
                  <a href={href} style={{ color: 'rgba(255,255,255,0.35)', fontSize: '14px', fontWeight: 300, textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#F97316')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}
                  >{label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p style={{ color: '#fff', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700, marginBottom: '24px' }}>Connect</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {['Instagram', 'TikTok', 'Facebook', 'Twitter'].map(s => (
                <li key={s}>
                  <a href="#" style={{ color: 'rgba(255,255,255,0.35)', fontSize: '14px', fontWeight: 300, textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#F97316')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}
                  >{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <p style={{ color: '#fff', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700, marginBottom: '24px' }}>Newsletter</p>
            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '13px', lineHeight: 1.7, fontWeight: 300, marginBottom: '20px' }}>
              Stay updated on seasonal menus &amp; new dishes.
            </p>
            <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '8px' }}>
              <input
                type="email"
                placeholder="Your email"
                style={{
                  flex: 1, background: 'none', border: 'none', outline: 'none',
                  color: '#fff', fontSize: '13px', fontWeight: 300, fontFamily: 'inherit',
                }}
              />
              <button style={{
                background: 'none', border: 'none', color: '#F97316',
                fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em',
                textTransform: 'uppercase', cursor: 'pointer', fontFamily: 'inherit',
              }}>Join</button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        maxWidth: '1280px', margin: '0 auto',
        paddingTop: '28px', borderTop: '1px solid rgba(255,255,255,0.06)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          © {year} EMBER &amp; CRUST. ALL RIGHTS RESERVED.
        </p>
        <div style={{ display: 'flex', gap: '28px' }}>
          {['PRIVACY', 'TERMS', 'COOKIES'].map(l => (
            <a key={l} href="#" style={{ color: 'rgba(255,255,255,0.2)', fontSize: '11px', letterSpacing: '0.12em', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.2)')}
            >{l}</a>
          ))}
        </div>
      </div>

      {/* Bottom glow */}
      <div style={{
        position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)',
        width: '600px', height: '200px',
        background: 'radial-gradient(ellipse, rgba(249,115,22,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
    </footer>
  );
}
