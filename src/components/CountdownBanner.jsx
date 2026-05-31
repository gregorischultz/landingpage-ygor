import { useState, useEffect } from 'react'

export default function CountdownBanner() {
  const [time, setTime] = useState({ h: 23, m: 47, s: 10 })

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev
        if (s > 0) return { h, m, s: s - 1 }
        if (m > 0) return { h, m: m - 1, s: 59 }
        if (h > 0) return { h: h - 1, m: 59, s: 59 }
        return { h: 0, m: 0, s: 0 }
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const pad = n => String(n).padStart(2, '0')

  return (
    <div style={{
      background: 'var(--red)',
      padding: '0.6rem 1rem',
      textAlign: 'center',
      fontSize: '0.82rem',
      fontWeight: 600,
      letterSpacing: '0.02em',
    }}>
      🔥 Offre expire dans:{' '}
      <span style={{ fontWeight: 800, letterSpacing: '0.05em' }}>
        {pad(time.h)}:{pad(time.m)}:{pad(time.s)}
      </span>
    </div>
  )
}
