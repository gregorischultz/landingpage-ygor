const CTA_LINK = '#'  // substituir pelo link de pagamento real

const included = [
  '9 modules en vidéo HD',
  'Accès à vie + mises à jour',
  'Groupe VIP Guitar Express',
  'Support direct du professeur',
  'Bonus improvisation',
]

export default function Pricing() {
  return (
    <section id="comprar" style={{ background: '#0a0a0a' }}>
      <div className="container sp">
        <div style={{ textAlign: 'center' }}>
          <span className="section-label">Offre Spéciale</span>
          <h2 className="section-heading">
            Commence <span className="gold">aujourd'hui</span>
          </h2>
          <div className="section-divider">◆</div>
        </div>

        {/* Card centered on desktop via container-narrow */}
        <div className="container-narrow" style={{ padding: 0 }}>
          <div style={{
            border: '1px solid var(--gold)',
            borderRadius: '12px',
            overflow: 'hidden',
          }}>
            {/* Price header */}
            <div style={{ padding: '1.5rem', borderBottom: '1px solid #2a2a2a' }}>
              <div style={{
                background: 'var(--gold)',
                color: '#000',
                fontSize: '0.65rem',
                fontWeight: 800,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                padding: '0.3rem 0.75rem',
                borderRadius: '4px',
                display: 'inline-block',
                marginBottom: '1rem',
              }}>
                Accès Complet Guitar Express
              </div>
              <div style={{
                display: 'flex', alignItems: 'flex-end',
                gap: '0.75rem', marginBottom: '0.25rem',
              }}>
                <div style={{ textDecoration: 'line-through', color: 'var(--text-muted)', fontSize: '1rem' }}>
                  197€
                </div>
                <div style={{ fontSize: '3.5rem', fontWeight: 900, color: 'var(--gold)', lineHeight: 1 }}>
                  97€
                </div>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>ou en 3x de 35€ sans frais</p>
            </div>

            {/* Includes */}
            <div style={{ padding: '1.25rem', borderBottom: '1px solid #2a2a2a' }}>
              <div style={{
                fontSize: '0.65rem', letterSpacing: '0.15em',
                color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.75rem',
              }}>
                Ce qui est inclus
              </div>
              {included.map(item => (
                <div key={item} style={{
                  display: 'flex', alignItems: 'center',
                  gap: '0.6rem', marginBottom: '0.5rem',
                  fontSize: '0.875rem', color: '#ddd',
                }}>
                  <span style={{ color: 'var(--gold)' }}>✓</span>
                  {item}
                </div>
              ))}
            </div>

            {/* CTA */}
            <div style={{ padding: '1.25rem' }}>
              <a href={CTA_LINK} className="btn-green" style={{ marginBottom: '0.5rem' }}>
                ✓ Commencer maintenant
              </a>
              <p style={{ textAlign: 'center', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                🔒 Paiement sécurisé · 14j de garantie
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
