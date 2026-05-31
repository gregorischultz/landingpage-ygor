const CTA_LINK = '#comprar'

export default function Navbar() {
  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 1.25rem',
      borderBottom: '1px solid #222',
    }}>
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
        padding: '0.45rem 1rem',
        borderRadius: '6px',
        textDecoration: 'none',
        textTransform: 'uppercase',
      }}>
        97€ →
      </a>
    </nav>
  )
}
