const CTA_LINK = '#comprar'

export default function Hero() {
  return (
    <section style={{ padding: '2.5rem 1.25rem 2rem', background: 'var(--bg-dark)' }}>
      <div style={{ marginBottom: '1.25rem', textAlign: 'center' }}>
        <span className="section-label">⚡ Méthode Guitar Express</span>
      </div>

      <h1 style={{
        fontSize: '3rem',
        fontWeight: 900,
        lineHeight: 1.05,
        textAlign: 'center',
        marginBottom: '1.25rem',
      }}>
        Arrête de<br />bloquer.<br />
        <span className="gold">Joue enfin.</span>
      </h1>

      <p style={{
        fontSize: '0.95rem',
        color: '#ccc',
        lineHeight: 1.6,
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
        <span>Débutants</span>
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'space-around',
        marginTop: '2.5rem',
        paddingTop: '2rem',
        borderTop: '1px solid #222',
      }}>
        {[
          { value: '1.2K+', label: 'Élèves' },
          { value: '3h05', label: 'Contenu HD' },
          { value: '97€', label: 'À Vie' },
        ].map(stat => (
          <div key={stat.label} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--gold)' }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '0.65rem', letterSpacing: '0.12em', color: 'var(--text-muted)', textTransform: 'uppercase', marginTop: '0.2rem' }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
