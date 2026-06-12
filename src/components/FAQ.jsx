import { useState } from 'react'

const faqs = [
  { q: 'Dois-je avoir une guitare ?', a: 'Oui, une guitare acoustique ou électrique est nécessaire pour pratiquer. N\'importe quelle guitare d\'entrée de gamme convient pour débuter.' },
  { q: 'C\'est pour les vrais débutants ?', a: 'Absolument. La méthode a été conçue depuis zéro — aucune notion préalable requise.' },
  { q: 'En combien de temps des résultats ?', a: 'La plupart des élèves jouent leurs premières chansons en 2 à 4 semaines avec une pratique régulière de 20-30 min/jour.' },
  { q: 'L\'accès est vraiment à vie ?', a: 'Oui, tu achètes une seule fois et tu gardes l\'accès pour toujours, y compris les futures mises à jour.' },
  { q: 'Ça marche sur mobile ?', a: 'Oui, la plateforme est 100% responsive — regarde les vidéos depuis ton téléphone, tablette ou ordinateur.' },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section style={{ background: 'var(--bg-dark)' }}>
      <div className="container sp">
        <div className="container-narrow" style={{ padding: 0 }}>
          <div style={{ textAlign: 'center' }}>
            <h2 className="section-heading">
              Questions <span className="gold">fréquentes</span>
            </h2>
            <div className="section-divider">◆</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {faqs.map((faq, i) => (
              <div key={i} style={{ borderBottom: '1px solid #2a2a2a' }}>
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  style={{
                    width: '100%', background: 'none', border: 'none',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '1rem 0', cursor: 'pointer',
                    color: 'var(--text)', textAlign: 'left',
                  }}
                >
                  <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{faq.q}</span>
                  <span style={{
                    color: 'var(--gold)', fontSize: '1.25rem',
                    flexShrink: 0, marginLeft: '0.75rem',
                  }}>
                    {open === i ? '−' : '+'}
                  </span>
                </button>
                {open === i && (
                  <p style={{
                    fontSize: '0.85rem', color: '#ccc', lineHeight: 1.65,
                    paddingBottom: '1rem',
                  }}>
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
