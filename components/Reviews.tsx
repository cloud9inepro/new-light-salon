'use client'
import { useState, useEffect } from 'react'
import { useReveal } from '@/hooks/useReveal'

const G = { gold: '#C49A3C', border: 'rgba(196,154,60,0.15)' }
const display = { fontFamily: "'Playfair Display', serif" }
const body = { fontFamily: "'Cormorant Garamond', serif" }
const ui = { fontFamily: "'DM Sans', sans-serif" }
const label = { ...ui, fontSize: '0.65rem', letterSpacing: '0.38em', textTransform: 'uppercase' as const, color: G.gold }

const reviews = [
  { name: 'Sarah M.', text: 'Joe has this place run like a really well-oiled machine. Amazing color, incredible Milbon products, and prices you can\'t beat anywhere in Brooklyn.' },
  { name: 'Priya K.', text: 'My first time dyeing my hair and the team absolutely nailed it. I wanted a balayage inspired by Jessica Alba and they brought my vision to life perfectly.' },
  { name: 'Linda R.', text: 'I\'ve been a loyal customer for years. Joe goes above and beyond for every client — and they haven\'t raised prices despite inflation. They truly care.' },
  { name: 'Maria T.', text: 'Joe listened to exactly what I wanted, offered expert advice, and the color is absolutely stunning. The whole experience from start to finish was amazing.' },
]

export default function Reviews() {
   const headerRef = useReveal()
  const [rev, setRev] = useState(0)
  const [key, setKey] = useState(0)

  useEffect(() => {
    const t = setInterval(() => { setRev(p => (p + 1) % reviews.length); setKey(k => k + 1) }, 5000)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="reviews" style={{ padding: '8rem 2.5rem', background: '#0D0D0D', position: 'relative', overflow: 'hidden' }}>
      <div ref={headerRef as any} className="reveal" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(196,154,60,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <span style={{ width: 36, height: 1, background: G.gold, display: 'block' }} />
          <span style={label}>Client Stories</span>
          <span style={{ width: 36, height: 1, background: G.gold, display: 'block' }} />
        </div>

        <div style={{ minHeight: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2.5rem' }}>
          <div key={key} className="fade-in">
            <div style={{ ...display, fontSize: '3.5rem', color: 'rgba(196,154,60,0.25)', lineHeight: 0.6, marginBottom: '1.5rem' }}>"</div>
            <p style={{ ...body, fontSize: 'clamp(1.15rem,2.5vw,1.5rem)', fontStyle: 'italic', fontWeight: 300, color: 'rgba(250,247,240,0.8)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
              {reviews[rev].text}
            </p>
            <div style={{ ...label, color: G.gold }}>— {reviews[rev].name}</div>
          </div>
        </div>

        {/* Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: '3rem' }}>
          {reviews.map((_, i) => (
            <button key={i} onClick={() => { setRev(i); setKey(k => k + 1) }}
              style={{ width: i === rev ? 22 : 6, height: 6, border: 'none', cursor: 'pointer', background: i === rev ? G.gold : 'rgba(196,154,60,0.2)', transition: 'all 0.3s', borderRadius: 3 }}
            />
          ))}
        </div>

        <div style={{ display: 'inline-block', padding: '1.3rem 2.5rem', border: `1px solid ${G.border}` }}>
          <div style={{ ...display, fontSize: '1.8rem', color: G.gold }}>4.6 ★</div>
          <div style={{ ...label, color: '#555', marginTop: 4, fontSize: '0.6rem' }}>Based on 550+ Google Reviews</div>
        </div>
      </div>
    </section>
  )
}