'use client'
import { useEffect, useRef } from 'react'

const G = { gold: '#C49A3C', goldLight: '#D4AF6A', muted: 'rgba(250,247,240,0.55)', border: 'rgba(196,154,60,0.15)' }
const display = { fontFamily: "'Playfair Display', serif" }
const ui = { fontFamily: "'DM Sans', sans-serif" }
const label = { ...ui, fontSize: '0.65rem', letterSpacing: '0.38em', textTransform: 'uppercase' as const, color: G.gold }

function useFadeUp(delay = 0) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(28px)'
    el.style.transition = `opacity 0.9s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.9s cubic-bezier(0.22,1,0.36,1) ${delay}ms`
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
        observer.unobserve(el)
      }
    }, { threshold: 0.1 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])
  return ref
}

export default function Hero() {
  const eyebrowRef = useFadeUp(0)
  const headingRef = useFadeUp(150)
  const descRef = useFadeUp(300)
  const btnsRef = useFadeUp(450)
  const statsRef = useFadeUp(600)

  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #0C0C0C 0%, #18140A 60%, #111 100%)',
    }}>

      {/* Glow */}
      <div style={{
        position: 'absolute', top: '15%', right: '8%',
        width: 480, height: 480, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(196,154,60,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Large bg text */}
      <div style={{
        position: 'absolute', right: 0, bottom: 40,
        ...display, fontSize: 'clamp(5rem, 18vw, 16rem)',
        color: 'rgba(196,154,60,0.03)',
        fontStyle: 'italic', lineHeight: 1,
        pointerEvents: 'none', userSelect: 'none',
      }}>Brooklyn</div>

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 1,
        width: '100%',
        maxWidth: 1100,
        margin: '0 auto',
        padding: '9rem 2rem 5rem',
      }}>

        {/* Eyebrow */}
        <div ref={eyebrowRef} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <span style={{ display: 'block', width: 36, height: 1, flexShrink: 0, background: G.gold }} />
          <span style={label}>Bay Ridge, Brooklyn, NY</span>
        </div>

        {/* Heading */}
        <h1 ref={headingRef} style={{
          ...display,
          fontSize: 'clamp(2.5rem, 6vw, 5.5rem)',
          lineHeight: 1.05, fontWeight: 400,
          marginBottom: '1.5rem',
          color: '#FAF7F0',
          maxWidth: 700,
        }}>
          Where Great Hair<br />
          <em style={{ color: G.gold }}>Comes Alive.</em>
        </h1>

        {/* Description */}
        <p ref={descRef} style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(1rem, 1.5vw, 1.3rem)',
          color: G.muted, lineHeight: 1.8,
          fontWeight: 300, maxWidth: 480,
          marginBottom: '2.5rem',
        }}>
          Expert color, precision cuts, and stunning balayage — delivered with care by Joe and his talented team in the heart of Bay Ridge.
        </p>

        {/* Buttons */}
        <div ref={btnsRef} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '4rem' }}>
          <a
            href="tel:+13479811693"
            style={{ ...ui, fontSize: '0.78rem', letterSpacing: '0.14em', textTransform: 'uppercase', background: G.gold, color: '#111', padding: '1rem 2.4rem', textDecoration: 'none', fontWeight: 500 }}
            onMouseEnter={e => (e.target as HTMLElement).style.background = G.goldLight}
            onMouseLeave={e => (e.target as HTMLElement).style.background = G.gold}
          >Call to Book</a>
          <a
            href="#services"
            style={{ ...ui, fontSize: '0.78rem', letterSpacing: '0.14em', textTransform: 'uppercase', border: `1px solid rgba(196,154,60,0.3)`, color: G.gold, padding: '1rem 2.4rem', textDecoration: 'none' }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = G.gold}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(196,154,60,0.3)'}
          >Our Services</a>
        </div>

        {/* Stats */}
        <div ref={statsRef} style={{
          display: 'flex', gap: '3rem', flexWrap: 'wrap',
          paddingTop: '2.5rem', borderTop: `1px solid ${G.border}`
        }}>
          {[['4.6 ★', 'Google Rating'], ['550+', '5-Star Reviews'], ['6 Days', 'Per Week']].map(([n, l]) => (
            <div key={l}>
              <div style={{ ...display, fontSize: '1.8rem', color: G.gold, lineHeight: 1 }}>{n}</div>
              <div style={{ ...label, color: '#555', marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}