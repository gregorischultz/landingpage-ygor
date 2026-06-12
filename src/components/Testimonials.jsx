const testimonials = [
  {
    initials: 'KV', name: 'Kapet Venceslas', badge: 'Joue depuis 3 semaines',
    text: 'Une pédagogie rare et efficace — j\'ai progressé plus vite qu\'en des mois de pratique seul.',
  },
  {
    initials: 'B', name: 'Benticos', badge: 'Débutant → Intermédiaire en 6 sem.',
    text: 'J\'ai enfin compris la logique de la guitare. La clarté des explications est bluffante.',
  },
  {
    initials: 'D', name: 'Daniel T.', badge: 'Premier solo en 4 semaines',
    text: 'Ce que je ne comprenais pas depuis des mois, c\'est clair maintenant. Merci infiniment !',
  },
]

export default function Testimonials() {
  return (
    <section style={{ background: 'var(--bg-dark)' }}>
      <div className="container sp">
        <div style={{ textAlign: 'center' }}>
          <span className="section-label">Ce que disent nos élèves</span>
          <h2 className="section-heading">
            Ils ont <span className="gold">franchi le pas</span>
          </h2>
          <div className="section-divider">◆</div>
        </div>

        <div className="testimonials-grid">
          {testimonials.map(t => (
            <div key={t.name} style={{
              background: 'var(--bg-card)',
              borderRadius: '10px',
              padding: '1.25rem',
              border: '1px solid #2a2a2a',
              display: 'flex',
              flexDirection: 'column',
            }}>
              <div style={{ color: 'var(--gold)', fontSize: '0.85rem', marginBottom: '0.75rem' }}>
                ★★★★★
              </div>
              <p style={{
                fontSize: '0.9rem', fontStyle: 'italic', lineHeight: 1.6,
                color: '#ddd', marginBottom: '1rem', flex: 1,
              }}>
                "{t.text}"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                  width: 38, height: 38, borderRadius: '50%',
                  background: 'var(--gold)', color: '#000',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 800, fontSize: '0.9rem', flexShrink: 0,
                }}>
                  {t.initials}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>{t.name}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--gold)', marginTop: '0.1rem' }}>
                    ✓ {t.badge}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
