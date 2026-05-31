const pains = [
  'Tu pratiques depuis des mois sans jouer une chanson en entier',
  'Les changements d\'accords ne se font pas à temps',
  'Des vidéos YouTube au hasard, sans vraie progression',
  'Tu ne sais pas par où commencer : théorie, technique ou chansons ?',
]

export default function PainPoints() {
  return (
    <section style={{ padding: '2.5rem 1.25rem', background: 'var(--bg-dark)' }}>
      <div style={{ textAlign: 'center' }}>
        <span className="section-label">Tu te reconnais ?</span>
        <h2 style={{ fontSize: '1.9rem', fontWeight: 900, lineHeight: 1.15 }}>
          Pourquoi la plupart{' '}
          <span className="gold">échouent</span> ?
        </h2>
        <div className="section-divider">◆</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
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
            <span style={{ color: 'var(--red)', fontWeight: 700, fontSize: '1rem', marginTop: '0.05rem' }}>✕</span>
            <span style={{ fontSize: '0.9rem', lineHeight: 1.5, color: '#ddd' }}>{pain}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
