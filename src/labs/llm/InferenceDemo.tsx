import { useState, useCallback } from 'react'
import { FeynmanBox } from '@/components/FeynmanBox'

const RESPONSE_TOKENS = [
  'Veliki',
  ' jezički',
  ' modeli',
  ' predviđaju',
  ' sledeći',
  ' token',
  ' na',
  ' osnovu',
  ' konteksta',
  '.',
]

export function InferenceDemo() {
  const [prompt, setPrompt] = useState('Objasni kako LLM generiše tekst')
  const [temperature, setTemperature] = useState(0.7)
  const [output, setOutput] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [tokenCount, setTokenCount] = useState(0)

  const generate = useCallback(async () => {
    setIsGenerating(true)
    setOutput('')
    setTokenCount(0)

    let accumulated = ''
    for (let i = 0; i < RESPONSE_TOKENS.length; i++) {
      const delay = temperature > 1 ? 200 + Math.random() * 300 : 80 + Math.random() * 120
      await new Promise((r) => setTimeout(r, delay))

      const token = RESPONSE_TOKENS[i]
      accumulated += token
      setOutput(accumulated)
      setTokenCount(i + 1)
    }

    setIsGenerating(false)
  }, [temperature])

  return (
    <div className="demo-panel">
      <h3>🔬 Interaktivni demo — Autoregresivni inference</h3>

      <FeynmanBox type="simple">
        Model ne generiše ceo odgovor odjednom. Predviđa jedan token, dodaje ga u kontekst, pa
        predviđa sledeći — kao predikcija reč po reč.
      </FeynmanBox>

      <input
        className="input-field"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Unesi prompt..."
        style={{ marginBottom: '0.75rem' }}
      />

      <div className="slider-row">
        <label>Temperature</label>
        <input
          type="range"
          min="0.1"
          max="2"
          step="0.1"
          value={temperature}
          onChange={(e) => setTemperature(Number(e.target.value))}
        />
        <span className="value">{temperature.toFixed(1)}</span>
      </div>

      <div className="demo-controls">
        <button className="btn btn--primary" onClick={generate} disabled={isGenerating}>
          {isGenerating ? 'Generiše...' : '▶ Pokreni inference'}
        </button>
        <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
          Tokeni: {tokenCount} | Latency sim: {isGenerating ? '...' : `${tokenCount * 45}ms`}
        </span>
      </div>

      <div className="output-stream">
        {output}
        {isGenerating && <span className="cursor-blink">▌</span>}
      </div>

      <FeynmanBox type="technical">
        KV cache čuva Key/Value matrice prethodnih tokena da se izbegne ponovno računanje.
        Temperature skalira logits pre softmax-a: viša = kreativnije, niža = determinističnije.
      </FeynmanBox>
    </div>
  )
}
