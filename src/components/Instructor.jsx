export default function Instructor() {
  return (
    <section style={{ padding: '2.5rem 1.25rem', background: '#111' }}>
      <div style={{ textAlign: 'center' }}>
        <span className="section-label">Qui va t'enseigner</span>
        <h2 style={{ fontSize: '1.9rem', fontWeight: 900 }}>
          Ton <span className="gold">professeur</span>
        </h2>
        <div className="section-divider">◆</div>
      </div>

      {/* Avatar */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
        <div style={{
          width: 90, height: 90,
          borderRadius: '50%',
          background: 'var(--gold)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '2rem', fontWeight: 900, color: '#000',
          border: '3px solid var(--gold)',
        }}>
          Y
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>Ygor</div>
          <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: '0.2rem' }}>
            Guitariste & Pédagogue · Les Guitaristes
          </div>
        </div>
      </div>

      {/* Bio placeholder */}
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
        {/* Ygor vai preencher esse texto com a história real dele */}
        → História real do Ygor — como começou do zero, qual foi sua maior dificuldade, e por que criou o Guitar Express.
      </div>

      {/* Tags */}
      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', justifyContent: 'center' }}>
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
    </section>
  )
}
