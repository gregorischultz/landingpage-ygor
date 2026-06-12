const modules = [
  { n: '01', icon: '🛡', title: 'Les Fondations Essentielles', desc: 'Posture, accordage, tablatures et premiers accords' },
  { n: '02', icon: '🎸', title: 'Les Notions Fondamentales', desc: 'Théorie appliquée, gammes basiques et rythme' },
  { n: '03', icon: '🎵', title: 'Les Familles d\'Accords', desc: 'Accords majeurs, mineurs, septième et progressions' },
  { n: '04', icon: '🎼', title: 'Les Gammes', desc: 'Pentatonique, majeure, mineure et application' },
  { n: '05', icon: '△', title: 'Les Triades', desc: 'Renversements et application sur tout le manche' },
  { n: '06', icon: '⚡', title: 'Les Power Chords', desc: 'Rock, punk et métal — le vocabulaire essentiel' },
  { n: '07', icon: '🎯', title: 'La Technique', desc: 'Vitesse, précision, legato et vibrato' },
  { n: '08', icon: '🥁', title: 'Les Rythmes', desc: 'Strumming patterns et groove pour tous les styles' },
  { n: '09', icon: '🎁', title: 'Bonus Improvisation', desc: 'Créer des solos et exprimer ta musicalité', bonus: true },
]

export default function Curriculum() {
  return (
    <section style={{ background: 'var(--bg-dark)' }}>
      <div className="container sp">
        <div style={{ textAlign: 'center' }}>
          <span className="section-label">Ce que tu vas apprendre</span>
          <h2 className="section-heading">
            La <span className="gold">formation</span>
          </h2>
          <div className="section-divider">◆</div>
        </div>

        <div className="curriculum-grid">
          {modules.map(mod => (
            <div key={mod.n} style={{
              background: 'var(--bg-card)',
              borderRadius: '8px',
              overflow: 'hidden',
              border: mod.bonus ? '1px solid var(--gold)' : '1px solid #2a2a2a',
            }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                padding: '0.9rem 1.1rem',
                borderBottom: '1px solid #2a2a2a',
              }}>
                <span style={{
                  background: 'var(--gold)', color: '#000',
                  fontWeight: 800, fontSize: '0.65rem',
                  padding: '0.2rem 0.45rem', borderRadius: '4px',
                  minWidth: 28, textAlign: 'center',
                }}>
                  {mod.n}
                </span>
                <span style={{ fontSize: '1rem' }}>{mod.icon}</span>
                <span style={{
                  fontWeight: 700, fontSize: '0.82rem',
                  textTransform: 'uppercase', letterSpacing: '0.05em',
                }}>
                  {mod.title}
                </span>
              </div>
              <div style={{ padding: '0.7rem 1.1rem', color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                {mod.desc}
              </div>
            </div>
          ))}
        </div>

        {/* Duration */}
        <div style={{
          background: 'var(--bg-card)',
          borderRadius: '8px',
          padding: '1.25rem',
          border: '1px solid #2a2a2a',
          display: 'flex', alignItems: 'center', gap: '1rem',
        }}>
          <span style={{ fontSize: '1.75rem' }}>🕐</span>
          <div>
            <div style={{
              fontSize: '0.65rem', color: 'var(--text-muted)',
              textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.2rem',
            }}>
              Durée Totale
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 900, lineHeight: 1.1 }}>
              <span className="gold">3h</span> et 5 min de contenu HD
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
