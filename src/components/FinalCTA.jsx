const CTA_LINK = '#comprar'

export default function FinalCTA() {
  return (
    <section style={{ padding: '3rem 1.25rem', background: 'var(--bg-dark)', textAlign: 'center' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '0.75rem' }}>
        Commence<br />aujourd'hui
      </h2>
      <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: 1.55 }}>
        1.200+ élèves ont déjà transformé leur jeu.<br />Tu es le suivant ?
      </p>
      <a href={CTA_LINK} className="btn-cta" style={{ marginBottom: '0.75rem' }}>
        🎸 Je veux apprendre →
      </a>
      <div className="trust-line">
        <span>14j garantis</span>
        <span>Accès immédiat</span>
        <span>Sans risque</span>
      </div>
    </section>
  )
}
