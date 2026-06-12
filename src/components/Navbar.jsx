const CTA_LINK = '#comprar'

export default function Navbar() {
  return (
    <nav style={{ borderBottom: '1px solid #222' }}>
      <div className="container">
        <div className="nav-inner">
          <span style={{
            color: 'var(--gold)',
            fontWeight: 800,
            fontSize: '0.9rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
          }}>
            Guitar Express
          </span>
          <a href={CTA_LINK} style={{
            background: 'var(--gold)',
            color: '#000',
            fontWeight: 800,
            fontSize: '0.75rem',
            letterSpacing: '0.08em',
            padding: '0.5rem 1.1rem',
            borderRadius: '6px',
            textDecoration: 'none',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}>
            97€ →
          </a>
        </div>
      </div>
    </nav>
  )
}
