import { useState, useCallback } from 'react'
import { FeynmanBox } from '@/components/FeynmanBox'

const KNOWLEDGE_BASE = [
  { id: 1, text: 'Transformer koristi self-attention za obradu sekvenci.', score: 0 },
  { id: 2, text: 'RAG kombinuje retrieval sa generativnim modelom.', score: 0 },
  { id: 3, text: 'Docker kontejnerizuje aplikacije za portabilnost.', score: 0 },
  { id: 4, text: 'BPE tokenizacija deli reči na subword jedinice.', score: 0 },
  { id: 5, text: 'MLOps automatizuje životni ciklus ML modela.', score: 0 },
]

const RAG_STEPS = [
  { icon: '❓', label: 'Query' },
  { icon: '🔢', label: 'Embed' },
  { icon: '🔍', label: 'Retrieve' },
  { icon: '📝', label: 'Augment' },
  { icon: '🤖', label: 'Generate' },
]

function simpleEmbed(text: string): number[] {
  const words = text.toLowerCase().split(/\s+/)
  const vec = new Array(8).fill(0)
  words.forEach((w, i) => {
    vec[i % 8] += w.charCodeAt(0) / 100
  })
  return vec
}

function cosineSim(a: number[], b: number[]): number {
  const dot = a.reduce((s, v, i) => s + v * b[i], 0)
  const magA = Math.sqrt(a.reduce((s, v) => s + v * v, 0))
  const magB = Math.sqrt(b.reduce((s, v) => s + v * v, 0))
  return magA && magB ? dot / (magA * magB) : 0
}

export function RagDemo() {
  const [query, setQuery] = useState('Kako Transformer obrađuje tekst?')
  const [activeStep, setActiveStep] = useState(-1)
  const [results, setResults] = useState<typeof KNOWLEDGE_BASE>([])
  const [answer, setAnswer] = useState('')
  const [isRunning, setIsRunning] = useState(false)

  const runRag = useCallback(async () => {
    setIsRunning(true)
    setResults([])
    setAnswer('')

    setActiveStep(0)
    await new Promise((r) => setTimeout(r, 600))

    setActiveStep(1)
    const queryVec = simpleEmbed(query)
    await new Promise((r) => setTimeout(r, 600))

    setActiveStep(2)
    const scored = KNOWLEDGE_BASE.map((doc) => ({
      ...doc,
      score: cosineSim(queryVec, simpleEmbed(doc.text)),
    }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
    setResults(scored)
    await new Promise((r) => setTimeout(r, 800))

    setActiveStep(3)
    await new Promise((r) => setTimeout(r, 600))

    setActiveStep(4)
    const context = scored.map((d) => d.text).join(' ')
    setAnswer(
      `Na osnovu konteksta: "${context.slice(0, 80)}..." — Transformer obrađuje tekst paralelno kroz self-attention mehanizam, gde svaki token "gleda" sve ostale tokene u sekvenci.`
    )
    setIsRunning(false)
  }, [query])

  return (
    <div className="demo-panel">
      <h3>🔬 Interaktivni demo — RAG (Retrieval-Augmented Generation)</h3>

      <FeynmanBox type="simple">
        Umesto da model "pogađa" iz memorije, RAG prvo pronađe relevantne dokumente, pa generiše
        odgovor utemeljen na tim podacima.
      </FeynmanBox>

      <input
        className="input-field"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Postavi pitanje..."
        style={{ marginBottom: '0.75rem' }}
      />

      <button className="btn btn--primary" onClick={runRag} disabled={isRunning}>
        {isRunning ? 'RAG radi...' : '▶ Pokreni RAG'}
      </button>

      <div className="rag-flow">
        {RAG_STEPS.map((step, i) => (
          <div key={step.label} className={`rag-step ${activeStep === i ? 'rag-step--active' : ''}`}>
            <div className="icon">{step.icon}</div>
            <div className="label">{step.label}</div>
          </div>
        ))}
      </div>

      {results.length > 0 && (
        <div style={{ marginTop: '1rem' }}>
          <strong style={{ fontSize: '0.85rem' }}>Retrieved chunks (top-3):</strong>
          {results.map((r) => (
            <div
              key={r.id}
              className="metric-bar"
              style={{ marginTop: '0.5rem' }}
            >
              <span className="bar-label" style={{ minWidth: '40px' }}>
                #{r.id}
              </span>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{ width: `${r.score * 100}%`, background: 'var(--color-mlops)' }}
                />
              </div>
              <span className="bar-value">{(r.score * 100).toFixed(0)}%</span>
            </div>
          ))}
          {results.map((r) => (
            <p key={`text-${r.id}`} style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>
              {r.text}
            </p>
          ))}
        </div>
      )}

      {answer && (
        <div className="feynman-box" style={{ marginTop: '1rem' }}>
          <h4>Generisani odgovor</h4>
          <p>{answer}</p>
        </div>
      )}

      <FeynmanBox type="technical">
        Pipeline: query → embedding model → ANN search u vector DB (Pinecone, Weaviate, pgvector) →
        top-k chunkova → prompt template → LLM generation sa grounding-om.
      </FeynmanBox>
    </div>
  )
}
