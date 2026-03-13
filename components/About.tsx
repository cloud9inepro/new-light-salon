'use client'
import { useReveal } from '@/hooks/useReveal'
import { useState, useEffect } from 'react'

const G = { gold: '#C49A3C', muted: 'rgba(250,247,240,0.55)', border: 'rgba(196,154,60,0.15)', borderHover: 'rgba(196,154,60,0.35)' }
const display = { fontFamily: "'Playfair Display', serif" }
const body = { fontFamily: "'Cormorant Garamond', serif" }
const ui = { fontFamily: "'DM Sans', sans-serif" }
const label = { ...ui, fontSize: '0.65rem', letterSpacing: '0.38em', textTransform: 'uppercase' as const, color: G.gold }

export default function About() {
  const headerRef = useReveal()
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return (
    <section id="about" style={{ padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 5vw, 2.5rem)', background: '#161616' }}>
      <div
        ref={headerRef as any}
        className="reveal"
        style={{
          maxWidth: 860,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
          gap: 'clamp(2rem, 5vw, 5rem)',
          alignItems: 'center',
        }}
      >
        {/* Text */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', marginBottom: '1.5rem' }}>
            <span style={{ width: 36, height: 1, background: G.gold, display: 'block', flexShrink: 0 }} />
            <span style={label}>Our Story</span>
          </div>
          <h2 style={{ ...display, fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 400, lineHeight: 1.25, marginBottom: '1.5rem' }}>
            Meet Joe & the Team
          </h2>
          <p style={{ ...body, fontSize: 'clamp(1rem, 2vw, 1.15rem)', color: G.muted, lineHeight: 1.9, fontWeight: 300, marginBottom: '1.2rem' }}>
            Joe runs New Light like a well-oiled machine. Busy from open to close, yet every client gets personal attention — he takes time to explain every procedure and ensures you leave looking and feeling your best.
          </p>
          <p style={{ ...body, fontSize: 'clamp(1rem, 2vw, 1.15rem)', color: G.muted, lineHeight: 1.9, fontWeight: 300 }}>
            Despite rising costs across New York City, New Light has kept its prices fair and honest. It's never been about the money here. It's about the people in the chair.
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '2.5rem' }}>
            {[['Milbon', 'Premium Products'], ['Fair', 'Honest Pricing']].map(([t, s]) => (
              <div key={t} style={{ flex: 1, padding: '1.3rem', border: `1px solid ${G.border}` }}>
                <div style={{ ...display, fontSize: '1.6rem', color: G.gold }}>{t}</div>
                <div style={{ ...label, color: '#555', marginTop: 4, fontSize: '0.58rem' }}>{s}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Visual — hidden on mobile */}
        {!isMobile && (
          <div style={{ position: 'relative' }}>
            <div style={{ aspectRatio: '3/4', background: 'linear-gradient(160deg,#1C1810,#251E0E)', border: `1px solid ${G.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative' }}>
              <div style={{ position: 'absolute', ...display, fontSize: '9rem', color: 'rgba(196,154,60,0.06)', fontStyle: 'italic', userSelect: 'none' }}>NL</div>
              <div style={{ textAlign: 'center', position: 'relative', zIndex: 1, padding: '2.5rem' }}>
                <div style={{ width: 72, height: 72, borderRadius: '50%', border: `1px solid ${G.borderHover}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', fontSize: '1.8rem' }}>✂</div>
                <div style={{ ...display, fontSize: '1.4rem', color: G.gold, marginBottom: '0.4rem' }}>New Light</div>
                <div style={{ ...label, color: '#555', fontSize: '0.58rem' }}>Hair Salon · Bay Ridge</div>
                <div style={{ marginTop: '2rem', padding: '1.2rem', border: `1px solid ${G.border}` }}>
                  <p style={{ ...body, fontStyle: 'italic', fontSize: '1rem', color: 'rgba(250,247,240,0.55)', lineHeight: 1.7 }}>
                    "It looks like mayhem but the staff knows what they're doing — amazing color, you can't beat it."
                  </p>
                  <div style={{ ...label, color: G.gold, marginTop: '0.8rem', fontSize: '0.6rem' }}>— Google Review</div>
                </div>
              </div>
            </div>
            <div style={{ position: 'absolute', top: 20, right: -18, bottom: -18, left: 18, border: '1px solid rgba(196,154,60,0.08)', zIndex: -1 }} />
          </div>
        )}
      </div>
    </section>
  )
}