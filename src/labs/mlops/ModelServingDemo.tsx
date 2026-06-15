import { useState } from 'react'
import { FeynmanBox } from '@/components/FeynmanBox'

type DeployStrategy = 'blue-green' | 'canary' | 'rolling'

export function ModelServingDemo() {
  const [strategy, setStrategy] = useState<DeployStrategy>('canary')
  const [traffic, setTraffic] = useState(10)
  const [requests, setRequests] = useState(0)
  const [v1Count, setV1Count] = useState(0)
  const [v2Count, setV2Count] = useState(0)

  const simulateRequest = () => {
    setRequests((r) => r + 1)
    const routeToV2 =
      strategy === 'blue-green'
        ? traffic >= 100
        : strategy === 'canary'
          ? Math.random() * 100 < traffic
          : Math.random() * 100 < traffic

    if (routeToV2) setV2Count((c) => c + 1)
    else setV1Count((c) => c + 1)
  }

  return (
    <div className="demo-panel">
      <h3>🔬 Interaktivni demo — Model Serving & Deploy</h3>

      <FeynmanBox type="analogy">
        Canary deploy je kao da prvo pustiš 10% korisnika na novu verziju. Ako ne padne, postepeno
        povećavaš — kao kanarinac u rudniku.
      </FeynmanBox>

      <div className="demo-controls">
        {(['canary', 'blue-green', 'rolling'] as DeployStrategy[]).map((s) => (
          <button
            key={s}
            className={`btn ${strategy === s ? 'btn--primary' : 'btn--secondary'}`}
            onClick={() => {
              setStrategy(s)
              setTraffic(s === 'blue-green' ? 100 : s === 'canary' ? 10 : 50)
            }}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="slider-row">
        <label>Traffic → v2</label>
        <input
          type="range"
          min="0"
          max="100"
          value={traffic}
          onChange={(e) => setTraffic(Number(e.target.value))}
        />
        <span className="value">{traffic}%</span>
      </div>

      <div style={{ display: 'flex', gap: '1.5rem', margin: '1rem 0' }}>
        <div style={{ flex: 1, textAlign: 'center', padding: '1rem', background: 'var(--color-bg)', borderRadius: 'var(--radius-sm)' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Model v1.0</div>
          <div style={{ fontSize: '1.5rem', fontFamily: 'var(--font-mono)' }}>{v1Count}</div>
          <div style={{ fontSize: '0.7rem' }}>requests</div>
        </div>
        <div style={{ flex: 1, textAlign: 'center', padding: '1rem', background: 'var(--color-bg)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-mlops)' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--color-mlops)' }}>Model v2.0 (new)</div>
          <div style={{ fontSize: '1.5rem', fontFamily: 'var(--font-mono)' }}>{v2Count}</div>
          <div style={{ fontSize: '0.7rem' }}>requests</div>
        </div>
      </div>

      <button className="btn btn--primary" onClick={simulateRequest}>
        Simuliraj request #{requests + 1}
      </button>

      <FeynmanBox type="technical">
        Serving: Triton, vLLM, TorchServe. Auto-scaling po QPS/latency. Shadow deployment šalje
        dupli traffic na novi model bez uticaja na korisnike.
      </FeynmanBox>
    </div>
  )
}
