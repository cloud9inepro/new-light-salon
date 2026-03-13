
const G = { gold: '#C49A3C', border: 'rgba(196,154,60,0.15)' }
const display = { fontFamily: "'Playfair Display', serif" }
const ui = { fontFamily: "'DM Sans', sans-serif" }

export default function Footer() {
  return (
    <footer style={{ padding: '2.5rem', background: '#0A0A0A', borderTop: `1px solid ${G.border}`, textAlign: 'center' }}>
      <div style={{ ...display, fontSize: '1.2rem', color: G.gold, marginBottom: 8 }}>New Light Hair Salon</div>
      <div style={{ ...ui, fontSize: '0.6rem', letterSpacing: '0.38em', textTransform: 'uppercase', color: '#3A3A3A' }}>
        2346 86th St, Brooklyn NY · (347) 981-1693
      </div>
      <div style={{ ...ui, fontSize: '0.65rem', color: '#2A2A2A', marginTop: '1.2rem' }}>
        © {new Date().getFullYear()} New Light Hair Salon
      </div>
    </footer>
  )
}