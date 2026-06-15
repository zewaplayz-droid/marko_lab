import { Fragment, useState, useMemo } from 'react'
import { FeynmanBox } from '@/components/FeynmanBox'

const WORDS = ['AI', 'menja', 'svet', 'brzo']

function softmax(values: number[]): number[] {
  const max = Math.max(...values)
  const exps = values.map((v) => Math.exp(v - max))
  const sum = exps.reduce((a, b) => a + b, 0)
  return exps.map((e) => e / sum)
}

function computeAttention(queryIdx: number, temperature: number): number[] {
  const raw = WORDS.map((_, i) => {
    const dist = Math.abs(i - queryIdx)
    return (4 - dist * 1.2) / temperature
  })
  return softmax(raw)
}

export function AttentionDemo() {
  const [queryIdx, setQueryIdx] = useState(1)
  const [temperature, setTemperature] = useState(1.0)

  const weights = useMemo(() => computeAttention(queryIdx, temperature), [queryIdx, temperature])

  const cellColor = (w: number) => `rgba(139, 92, 246, ${w})`

  return (
    <div className="demo-panel">
      <h3>🔬 Interaktivni demo — Self-Attention</h3>

      <FeynmanBox type="analogy">
        Zamisli da svaka reč u rečenici postavlja pitanje: "Koliko su mi ostale reči bitne?" —
        attention weight je odgovor.
      </FeynmanBox>

      <div className="demo-controls">
        <label style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
          Query token:
          <select
            className="input-field"
            style={{ width: 'auto', marginLeft: '0.5rem' }}
            value={queryIdx}
            onChange={(e) => setQueryIdx(Number(e.target.value))}
          >
            {WORDS.map((w, i) => (
              <option key={w} value={i}>
                {w}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="slider-row">
        <label>Temperature</label>
        <input
          type="range"
          min="0.3"
          max="3"
          step="0.1"
          value={temperature}
          onChange={(e) => setTemperature(Number(e.target.value))}
        />
        <span className="value">{temperature.toFixed(1)}</span>
      </div>

      <div className="attention-matrix" style={{ gridTemplateColumns: `60px repeat(${WORDS.length}, 48px)` }}>
        <div />
        {WORDS.map((w) => (
          <div key={`col-${w}`} className="attention-label">
            {w}
          </div>
        ))}

        {WORDS.map((fromWord, fromIdx) => (
          <Fragment key={fromWord}>
            <div className="attention-label">{fromWord}</div>
            {weights.map((w, toIdx) => (
              <div
                key={`${fromWord}-${toIdx}`}
                className="attention-cell"
                style={{
                  background: fromIdx === queryIdx ? cellColor(w) : 'var(--color-bg)',
                  opacity: fromIdx === queryIdx ? 1 : 0.3,
                  fontWeight: fromIdx === queryIdx ? 600 : 400,
                }}
                title={`${fromWord} → ${WORDS[toIdx]}: ${(w * 100).toFixed(1)}%`}
              >
                {fromIdx === queryIdx ? `${(w * 100).toFixed(0)}%` : ''}
              </div>
            ))}
          </Fragment>
        ))}
      </div>

      <FeynmanBox type="technical">
        Attention(Q,K,V) = softmax(QKᵀ / √dₖ) · V. Query traži, Key nudi, Value nosi informaciju.
        Multi-head attention pokreće ovu operaciju paralelno u h glava.
      </FeynmanBox>
    </div>
  )
}
