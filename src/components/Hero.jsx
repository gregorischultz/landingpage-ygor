import heroImg from '../assets/hero.png'

const CTA_LINK = '#comprar'

const stats = [
  { value: '1.2K+', label: 'Élèves' },
  { value: '3h05', label: 'Contenu HD' },
  { value: '97€', label: 'À Vie' },
]

export default function Hero() {
  return (
    <section style={{ background: 'var(--bg-dark)' }}>
      <div className="container sp">
        <div className="hero-grid">

          {/* ── Left / Main column ── */}
          <div className="hero-text-col">
            <span className="section-label">⚡ Méthode Guitar Express</span>

            <h1 className="hero-h1">
              Arrête de<br />bloquer.<br />
              <span className="gold">Joue enfin.</span>
            </h1>

            <p style={{
              fontSize: '0.95rem',
              color: '#ccc',
              lineHeight: 1.65,
              borderLeft: '3px solid var(--gold)',
              paddingLeft: '0.875rem',
              marginBottom: '2rem',
            }}>
              Tu as essayé d'apprendre la guitare et abandonné sans voir de progrès — cette méthode a été conçue pour toi.
            </p>

            <a href={CTA_LINK} className="btn-cta" style={{ marginBottom: '0.75rem' }}>
              🎸 Je veux apprendre →
            </a>

            <div className="trust-line">
              <span>Accès immédiat</span>
              <span>14j garantis</span>
              <span>Débutants bienvenus</span>
            </div>

            {/* Stats row — always visible, layout adapts */}
            <div className="hero-stats-row">
              {stats.map(stat => (
                <div key={stat.label} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--gold)' }}>
                    {stat.value}
                  </div>
                  <div style={{
                    fontSize: '0.65rem',
                    letterSpacing: '0.12em',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    marginTop: '0.2rem',
                  }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right column (desktop only) ── */}
          <div className="hero-side-col">
            <div style={{
              border: '1px solid #2a2a2a',
              borderRadius: '16px',
              overflow: 'hidden',
              background: 'var(--bg-card)',
            }}>
              <div style={{
                background: 'linear-gradient(160deg, #1a1200 0%, #0d0d0d 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2rem',
                minHeight: '220px',
              }}>
                <img
                  src={heroImg}
                  alt="Ygor — Guitar Express"
                  style={{
                    maxWidth: '180px',
                    width: '100%',
                    borderRadius: '12px',
                    border: '2px solid #2a2a2a',
                  }}
                />
              </div>

              <div style={{ padding: '1.5rem' }}>
                <div style={{ fontWeight: 800, fontSize: '0.9rem', marginBottom: '0.2rem' }}>
                  Guitar Express
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                  Formation complète · 9 modules
                </div>

                {stats.map(stat => (
                  <div key={stat.label} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.65rem 0',
                    borderTop: '1px solid #2a2a2a',
                  }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{stat.label}</span>
                    <span style={{ fontSize: '1.1rem', fontWeight: 900, color: 'var(--gold)' }}>{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
