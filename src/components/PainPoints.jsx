const pains = [
  'Tu pratiques depuis des mois sans jouer une chanson en entier',
  'Les changements d\'accords ne se font pas à temps',
  'Des vidéos YouTube au hasard, sans vraie progression',
  'Tu ne sais pas par où commencer : théorie, technique ou chansons ?',
]

export default function PainPoints() {
  return (
    <section style={{ background: 'var(--bg-dark)' }}>
      <div className="container sp">
        <div style={{ textAlign: 'center' }}>
          <span className="section-label">Tu te reconnais ?</span>
          <h2 className="section-heading">
            Pourquoi la plupart{' '}
            <span className="gold">échouent</span> ?
          </h2>
          <div className="section-divider">◆</div>
        </div>

        <div className="pain-grid">
          {pains.map((pain, i) => (
            <div key={i} style={{
              background: 'var(--bg-card)',
              borderRadius: '8px',
              padding: '1rem 1.25rem',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.75rem',
              border: '1px solid #2a2a2a',
            }}>
              <span style={{ color: 'var(--red)', fontWeight: 700, fontSize: '1rem', marginTop: '0.05rem', flexShrink: 0 }}>
                ✕
              </span>
              <span style={{ fontSize: '0.9rem', lineHeight: 1.5, color: '#ddd' }}>{pain}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
