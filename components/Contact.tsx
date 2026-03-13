'use client'
import { useReveal } from '@/hooks/useReveal'
import { useState, useEffect } from 'react'

const G = { gold: '#C49A3C', goldLight: '#D4AF6A', muted: 'rgba(250,247,240,0.55)', border: 'rgba(196,154,60,0.15)' }
const display = { fontFamily: "'Playfair Display', serif" }
const body = { fontFamily: "'Cormorant Garamond', serif" }
const ui = { fontFamily: "'DM Sans', sans-serif" }
const label = { ...ui, fontSize: '0.65rem', letterSpacing: '0.38em', textTransform: 'uppercase' as const, color: G.gold }

const hours = [
  ['Monday', '9:30 AM – 6:30 PM'], ['Tuesday', '9:30 AM – 6:30 PM'],
  ['Wednesday', '9:30 AM – 6:30 PM'], ['Thursday', 'Closed'],
  ['Friday', '9:30 AM – 6:30 PM'], ['Saturday', '9:30 AM – 6:30 PM'],
  ['Sunday', '9:30 AM – 6:30 PM'],
]

export default function Contact() {
  const headerRef = useReveal()
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return (
    <section id="contact" style={{ padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 5vw, 2.5rem)', background: '#161616' }}>
      <div
        ref={headerRef as any}
        className="reveal"
        style={{
          maxWidth: 860,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
          gap: isMobile ? '3rem' : '5rem',
        }}
      >

        {/* Hours */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', marginBottom: '2rem' }}>
            <span style={{ width: 36, height: 1, background: G.gold, display: 'block', flexShrink: 0 }} />
            <span style={label}>Hours</span>
          </div>
          <h2 style={{ ...display, fontSize: 'clamp(1.6rem, 4vw, 2.2rem)', fontWeight: 400, marginBottom: '2rem' }}>
            When We&apos;re Open
          </h2>
          {hours.map(([d, h]) => (
            <div key={d} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.7rem 0', borderBottom: '1px solid rgba(196,154,60,0.08)' }}>
              <span style={{ ...ui, fontSize: '0.85rem', color: h === 'Closed' ? '#3A3A3A' : 'rgba(250,247,240,0.65)' }}>{d}</span>
              <span style={{ ...ui, fontSize: '0.85rem', color: h === 'Closed' ? '#3A3A3A' : G.gold }}>{h}</span>
            </div>
          ))}
        </div>

        {/* Contact */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', marginBottom: '2rem' }}>
            <span style={{ width: 36, height: 1, background: G.gold, display: 'block', flexShrink: 0 }} />
            <span style={label}>Location</span>
          </div>
          <h2 style={{ ...display, fontSize: 'clamp(1.6rem, 4vw, 2.2rem)', fontWeight: 400, marginBottom: '2rem' }}>
            Find Us
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ padding: '1.3rem', border: `1px solid ${G.border}` }}>
              <div style={{ ...label, color: '#555', marginBottom: 8, fontSize: '0.58rem' }}>Address</div>
              <div style={{ ...body, fontSize: '1.05rem', color: G.muted, lineHeight: 1.7 }}>
                2346 86th Street<br />Brooklyn, NY 11214
              </div>
            </div>
            <div style={{ padding: '1.3rem', border: `1px solid ${G.border}` }}>
              <div style={{ ...label, color: '#555', marginBottom: 8, fontSize: '0.58rem' }}>Phone</div>
              <a href="tel:+13479811693" style={{ ...display, fontSize: '1.4rem', color: G.gold, textDecoration: 'none' }}>
                (347) 981-1693
              </a>
            </div>
              <a
              href="tel:+13479811693"
              style={{ display: 'block', textAlign: 'center', ...ui, fontSize: '0.78rem', letterSpacing: '0.14em', textTransform: 'uppercase', background: G.gold, color: '#111', padding: '1.1rem 2rem', textDecoration: 'none', fontWeight: 500 }}
              onMouseEnter={e => (e.target as HTMLElement).style.background = G.goldLight}
              onMouseLeave={e => (e.target as HTMLElement).style.background = G.gold}
            >Call to Book Your Visit</a>
            <div style={{ padding: '1.2rem', background: 'rgba(196,154,60,0.04)', border: '1px solid rgba(196,154,60,0.08)' }}>
              <p style={{ ...body, fontSize: '0.95rem', color: G.muted, lineHeight: 1.7, fontStyle: 'italic' }}>
                Walk-ins welcome. Call ahead for guaranteed availability.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}