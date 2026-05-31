const CTA_LINK = '#comprar'
const VIDEO_URL = 'https://www.youtube.com/embed/SEU_VIDEO_ID' // substituir pelo ID real

export default function VideoSection() {
  return (
    <section style={{ background: '#111', padding: '2.5rem 1.25rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        <span className="section-label">▶ Regarde avant de décider</span>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 900, lineHeight: 1.2 }}>
          La méthode{' '}
          <span className="gold">Guitar Express</span>
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.4rem' }}>
          Ygor t'explique tout en ~4 minutes
        </p>
      </div>

      {/* Video embed */}
      <div style={{
        position: 'relative',
        background: '#1a1a1a',
        borderRadius: '10px',
        overflow: 'hidden',
        aspectRatio: '16/9',
        border: '1px solid #2a2a2a',
        marginBottom: '1.5rem',
      }}>
        {/* Placeholder — trocar por iframe real quando tiver o link */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          background: 'linear-gradient(135deg, #1a1200 0%, #0d0d0d 100%)',
          gap: '0.75rem',
        }}>
          <div style={{
            width: 56, height: 56,
            background: 'var(--gold)',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.25rem',
          }}>▶</div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            🔴 PRÉSENTATION
          </span>
        </div>
      </div>

      {/* Video meta */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: '0.5rem',
        background: 'var(--bg-card)',
        borderRadius: '8px',
        padding: '1rem',
        marginBottom: '1.5rem',
        textAlign: 'center',
      }}>
        {[
          { val: '~4 min', label: 'Vidéo' },
          { val: 'Par Ygor', label: 'Professeur' },
          { val: 'Gratuit', label: 'Sans engagement' },
        ].map(item => (
          <div key={item.label} style={{ borderRight: item.label !== 'Sans engagement' ? '1px solid #2a2a2a' : 'none' }}>
            <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>{item.val}</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '0.2rem' }}>{item.label}</div>
          </div>
        ))}
      </div>

      {/* Inline price + CTA */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
        <div>
          <div style={{ textDecoration: 'line-through', color: 'var(--text-muted)', fontSize: '0.85rem' }}>197€</div>
          <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--gold)', lineHeight: 1 }}>97€</div>
        </div>
        <a href={CTA_LINK} className="btn-green" style={{ flex: 1 }}>
          ✓ Commencer maintenant
        </a>
      </div>
      <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textAlign: 'center' }}>
        🔒 14 jours de garantie · Sans risque
      </p>
    </section>
  )
}
