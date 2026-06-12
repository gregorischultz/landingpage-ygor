const CTA_LINK = '#comprar'

export default function VideoSection() {
  return (
    <section style={{ background: '#111' }}>
      <div className="container sp">

        {/* Header — full width above the 2-col layout */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <span className="section-label">▶ Regarde avant de décider</span>
          <h2 className="section-heading">
            La méthode{' '}
            <span className="gold">Guitar Express</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.4rem' }}>
            Ygor t'explique tout en ~4 minutes
          </p>
        </div>

        <div className="video-layout">

          {/* ── Video embed ── */}
          <div className="video-main-col">
            <div style={{
              position: 'relative',
              background: '#1a1a1a',
              borderRadius: '10px',
              overflow: 'hidden',
              aspectRatio: '16/9',
              border: '1px solid #2a2a2a',
            }}>
              {/* Placeholder — trocar por iframe quando tiver o link */}
              <div style={{
                position: 'absolute', inset: 0,
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                background: 'linear-gradient(135deg, #1a1200 0%, #0d0d0d 100%)',
                gap: '0.75rem',
              }}>
                <div style={{
                  width: 64, height: 64,
                  background: 'var(--gold)',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.4rem',
                }}>
                  ▶
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>
                  🔴 PRÉSENTATION
                </span>
              </div>
            </div>
          </div>

          {/* ── Side: meta + CTA ── */}
          <div className="video-side-col">
            {/* Meta grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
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
              ].map((item, i, arr) => (
                <div key={item.label} style={{
                  borderRight: i < arr.length - 1 ? '1px solid #2a2a2a' : 'none',
                }}>
                  <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>{item.val}</div>
                  <div style={{
                    fontSize: '0.65rem',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    marginTop: '0.2rem',
                  }}>
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Price + CTA */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
              <div>
                <div style={{ textDecoration: 'line-through', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  197€
                </div>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--gold)', lineHeight: 1 }}>
                  97€
                </div>
              </div>
              <a href={CTA_LINK} className="btn-green" style={{ flex: 1 }}>
                ✓ Commencer maintenant
              </a>
            </div>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textAlign: 'center' }}>
              🔒 14 jours de garantie · Sans risque
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}
