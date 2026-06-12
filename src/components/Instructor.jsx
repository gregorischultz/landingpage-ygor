export default function Instructor() {
  return (
    <section style={{ background: '#111' }}>
      <div className="container sp">
        <div style={{ textAlign: 'center' }}>
          <span className="section-label">Qui va t'enseigner</span>
          <h2 className="section-heading">
            Ton <span className="gold">professeur</span>
          </h2>
          <div className="section-divider">◆</div>
        </div>

        <div className="instructor-layout">
          {/* Avatar + name */}
          <div style={{ textAlign: 'center', flexShrink: 0 }}>
            <div style={{
              width: 100, height: 100,
              borderRadius: '50%',
              background: 'var(--gold)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '2.2rem', fontWeight: 900, color: '#000',
              border: '3px solid var(--gold)',
              margin: '0 auto 0.75rem',
            }}>
              Y
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>Ygor</div>
            <div style={{
              fontSize: '0.65rem',
              color: 'var(--text-muted)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginTop: '0.2rem',
            }}>
              Guitariste & Pédagogue
            </div>
          </div>

          {/* Bio + tags */}
          <div className="instructor-bio">
            <div style={{
              background: 'var(--bg-card)',
              borderRadius: '8px',
              padding: '1.25rem',
              border: '1px solid #2a2a2a',
              marginBottom: '1.25rem',
              fontSize: '0.9rem',
              lineHeight: 1.65,
              color: '#ccc',
              fontStyle: 'italic',
            }}>
              → História real do Ygor — como começou do zero, qual foi sua maior dificuldade, e por que criou o Guitar Express.
            </div>

            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              {['🎸 +10 ans', '🎓 +1.200 élèves', '📹 Les Guitaristes'].map(tag => (
                <span key={tag} style={{
                  padding: '0.35rem 0.85rem',
                  borderRadius: '20px',
                  border: '1px solid var(--gold)',
                  color: 'var(--gold)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
