'use client'
import { useState } from 'react'

const G = { gold: '#C49A3C', goldLight: '#D4AF6A', border: 'rgba(196,154,60,0.15)' }
const display = { fontFamily: "'Playfair Display', serif" }
const ui = { fontFamily: "'DM Sans', sans-serif" }

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 2.5rem', height: 68,
        background: 'rgba(17,17,17,0.96)',
        backdropFilter: 'blur(12px)',
        borderBottom: `1px solid ${G.border}`,
      }}>

        {/* Logo */}
        <div>
          <div style={{ ...display, fontSize: '1.15rem', color: G.gold, letterSpacing: '0.04em' }}>New Light</div>
          <div style={{ ...ui, fontSize: '0.58rem', letterSpacing: '0.38em', textTransform: 'uppercase', color: '#666' }}>Hair Salon · Brooklyn</div>
        </div>

        {/* Desktop links — hidden on mobile via JS */}
        <div id="desktop-links" style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
          {['Services', 'About', 'Reviews', 'Contact'].map(s => (
            <a key={s} href={`#${s.toLowerCase()}`} style={{
              ...ui, fontSize: '0.75rem', letterSpacing: '0.12em',
              textTransform: 'uppercase', color: '#888', textDecoration: 'none',
            }}
              onMouseEnter={e => (e.target as HTMLElement).style.color = G.gold}
              onMouseLeave={e => (e.target as HTMLElement).style.color = '#888'}
            >{s}</a>
          ))}
          <a href="tel:+13479811693" style={{
            ...ui, fontSize: '0.72rem', letterSpacing: '0.12em',
            textTransform: 'uppercase', background: G.gold,
            color: '#111', padding: '0.5rem 1.3rem',
            textDecoration: 'none', fontWeight: 500,
          }}
            onMouseEnter={e => (e.target as HTMLElement).style.background = G.goldLight}
            onMouseLeave={e => (e.target as HTMLElement).style.background = G.gold}
          >Book Now</a>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          style={{ display: 'none', flexDirection: 'column', gap: 6, background: 'none', border: 'none', cursor: 'pointer', padding: 8 }}
          id="hamburger"
        >
          <span style={{ display: 'block', width: 24, height: 1.5, background: G.gold }} />
          <span style={{ display: 'block', width: 24, height: 1.5, background: G.gold }} />
          <span style={{ display: 'block', width: 16, height: 1.5, background: G.gold }} />
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div style={{
          position: 'fixed', top: 68, left: 0, right: 0, zIndex: 99,
          display: 'flex', flexDirection: 'column', gap: '1.5rem',
          padding: '1.5rem 2rem',
          background: 'rgba(17,17,17,0.98)',
          backdropFilter: 'blur(12px)',
          borderBottom: `1px solid ${G.border}`,
        }}>
          {['Services', 'About', 'Reviews', 'Contact'].map(s => (
            <a key={s} href={`#${s.toLowerCase()}`} onClick={() => setOpen(false)} style={{
              ...ui, fontSize: '0.85rem', letterSpacing: '0.2em',
              textTransform: 'uppercase', color: '#888', textDecoration: 'none',
            }}>{s}</a>
          ))}
          <a href="tel:+13479811693" style={{
            ...ui, fontSize: '0.8rem', letterSpacing: '0.12em',
            textTransform: 'uppercase', background: G.gold,
            color: '#111', padding: '0.9rem 1.5rem',
            textDecoration: 'none', fontWeight: 500, textAlign: 'center',
          }}>Book Now</a>
        </div>
      )}

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 768px) {
          #desktop-links { display: none !important; }
          #hamburger { display: flex !important; }
        }
      `}</style>
    </>
  )
}