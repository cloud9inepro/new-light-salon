'use client'
import { useReveal } from '@/hooks/useReveal'
import { useState, useEffect } from 'react'

const G = { gold: '#C49A3C', muted: 'rgba(250,247,240,0.55)', border: 'rgba(196,154,60,0.15)' }
const display = { fontFamily: "'Playfair Display', serif" }
const body = { fontFamily: "'Cormorant Garamond', serif" }
const ui = { fontFamily: "'DM Sans', sans-serif" }
const label = { ...ui, fontSize: '0.65rem', letterSpacing: '0.38em', textTransform: 'uppercase' as const, color: G.gold }

const services = [
  { name: 'Hair Color', desc: 'Full color, highlights & toning using premium Milbon products' },
  { name: 'Balayage', desc: 'Hand-painted sun-kissed color tailored to your natural tones' },
  { name: 'Cut & Style', desc: 'Precision cuts from skilled stylists who truly listen' },
  { name: 'Wash & Blowout', desc: 'Relaxing wash with expert styling and scalp massage' },
  { name: 'Conditioning Treatment', desc: 'Deep Milbon treatments for shine, softness & strength' },
  { name: 'Color Correction', desc: 'Expert correction for faded, damaged or uneven color' },
]

export default function Services() {
  const headerRef = useReveal()
  const gridRef = useReveal()
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const columns = isMobile ? '1fr' : 'repeat(3, 1fr)'

  return (
    <section id="services" style={{ padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 5vw, 2.5rem)', background: '#111111' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>

        {/* Header */}
        <div ref={headerRef as any} className="reveal" style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 5vw, 5rem)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <span style={{ width: 36, height: 1, background: G.gold, display: 'block' }} />
            <span style={label}>What We Offer</span>
            <span style={{ width: 36, height: 1, background: G.gold, display: 'block' }} />
          </div>
          <h2 style={{ ...display, fontSize: 'clamp(2rem,4vw,2.8rem)', fontWeight: 400 }}>Our Services</h2>
        </div>

        {/* Grid */}
        <div ref={gridRef as any} className="reveal" style={{ display: 'grid', gridTemplateColumns: columns, gap: '1px', background: G.border }}>
          {services.map((s, i) => (
            <div key={i}
              style={{ background: '#111111', padding: isMobile ? '1.8rem 1.4rem' : '2.2rem 1.8rem', transition: 'background 0.3s', cursor: 'default' }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#161310'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = '#111111'}
            >
              <div style={{ color: G.gold, fontSize: '0.75rem', marginBottom: '1rem' }}>✦</div>
              <h3 style={{ ...display, fontSize: isMobile ? '1.1rem' : '1.2rem', fontWeight: 400, marginBottom: '0.65rem' }}>{s.name}</h3>
              <p style={{ ...body, fontSize: '0.95rem', color: G.muted, lineHeight: 1.7, fontWeight: 300 }}>{s.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <a href="tel:+13479811693" style={{
            ...ui, fontSize: '0.72rem', letterSpacing: '0.18em',
            textTransform: 'uppercase', color: G.gold,
            textDecoration: 'none', borderBottom: '1px solid rgba(196,154,60,0.3)',
            paddingBottom: 3, display: 'inline-block',
          }}>
            Call to discuss your look → (347) 981-1693
          </a>
        </div>
      </div>
    </section>
  )
}