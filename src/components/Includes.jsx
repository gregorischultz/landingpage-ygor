const items = [
  { icon: '▶️', title: 'Vidéos HD', desc: 'Sur tous tes appareils' },
  { icon: '∞', title: 'À Vie', desc: 'Apprends à ton rythme' },
  { icon: '👥', title: 'Groupe VIP', desc: 'Communauté privée' },
  { icon: '🔄', title: 'Mises à Jour', desc: 'Contenu enrichi' },
]

export default function Includes() {
  return (
    <section style={{ background: '#111' }}>
      <div className="container sp">
        <div style={{ textAlign: 'center' }}>
          <span className="section-label">Tout inclus</span>
          <h2 className="section-heading">
            Accès <span className="gold">complet</span>
          </h2>
          <div className="section-divider">◆</div>
        </div>

        <div className="includes-grid">
          {items.map(item => (
            <div key={item.title} style={{
              background: 'var(--bg-card2)',
              border: '1px solid #2a2a2a',
              borderRadius: '10px',
              padding: '1.5rem 1rem',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '1.75rem', marginBottom: '0.6rem' }}>{item.icon}</div>
              <div style={{
                fontWeight: 700, fontSize: '0.78rem',
                letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.3rem',
              }}>
                {item.title}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
