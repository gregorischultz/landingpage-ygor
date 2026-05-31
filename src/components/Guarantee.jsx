export default function Guarantee() {
  return (
    <section style={{ padding: '2.5rem 1.25rem', background: '#111' }}>
      <div style={{ textAlign: 'center' }}>
        <span className="section-label">Zéro Risque</span>
        <h2 style={{ fontSize: '1.9rem', fontWeight: 900 }}>
          Mes <span className="gold">Garanties</span>
        </h2>
        <div className="section-divider">◆</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{
          background: 'var(--bg-card)',
          borderRadius: '10px',
          padding: '1.5rem',
          border: '1px solid #2a2a2a',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🔄</div>
          <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--gold)', lineHeight: 1 }}>14</div>
          <div style={{ fontSize: '0.65rem', letterSpacing: '0.15em', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>Jours</div>
          <div style={{ fontWeight: 800, fontSize: '0.8rem', letterSpacing: '0.1em', color: 'var(--gold)', marginBottom: '0.75rem' }}>
            Inconditionnelle
          </div>
          <p style={{ fontSize: '0.85rem', color: '#ccc', lineHeight: 1.55 }}>
            Pas satisfait pour n'importe quelle raison — remboursement 100% immédiat.
          </p>
        </div>

        <div style={{
          background: 'var(--bg-card)',
          borderRadius: '10px',
          padding: '1.5rem',
          border: '1px solid #2a2a2a',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📈</div>
          <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#4CAF50', lineHeight: 1 }}>100%</div>
          <div style={{ fontSize: '0.65rem', letterSpacing: '0.15em', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>Remboursé</div>
          <div style={{ fontWeight: 800, fontSize: '0.8rem', letterSpacing: '0.1em', color: '#4CAF50', marginBottom: '0.75rem' }}>
            De Résultat
          </div>
          <p style={{ fontSize: '0.85rem', color: '#ccc', lineHeight: 1.55 }}>
            Méthode suivie sans résultats ? Je rembourse l'intégralité, sans discussion.
          </p>
        </div>
      </div>
    </section>
  )
}
