import { useState } from 'react'
import { FeynmanBox } from '@/components/FeynmanBox'

interface ContainerLayer {
  name: string
  size: string
  color: string
}

const LAYERS: ContainerLayer[] = [
  { name: 'App code (React)', size: '12 MB', color: 'var(--color-accent)' },
  { name: 'node_modules', size: '180 MB', color: 'var(--color-devops)' },
  { name: 'Node.js runtime', size: '45 MB', color: 'var(--color-mlops)' },
  { name: 'Alpine Linux base', size: '5 MB', color: 'var(--color-text-muted)' },
]

export function ContainersDemo() {
  const [replicas, setReplicas] = useState(1)
  const [isScaling, setIsScaling] = useState(false)

  const scale = (n: number) => {
    setIsScaling(true)
    setReplicas(n)
    setTimeout(() => setIsScaling(false), 600)
  }

  return (
    <div className="demo-panel">
      <h3>🔬 Interaktivni demo — Docker & Kubernetes</h3>

      <FeynmanBox type="simple">
        Docker image je recept (slojevi fajlova). Container je jelo pripremljeno po receptu.
        Kubernetes drži N kopija (replica) živim.
      </FeynmanBox>

      <div style={{ margin: '1.25rem 0' }}>
        <strong style={{ fontSize: '0.85rem' }}>Image slojevi (odozgo nadole):</strong>
        {LAYERS.map((layer, i) => (
          <div key={layer.name} className="metric-bar" style={{ marginTop: '0.5rem' }}>
            <span className="bar-label">{layer.name}</span>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{
                  width: `${100 - i * 20}%`,
                  background: layer.color,
                }}
              />
            </div>
            <span className="bar-value">{layer.size}</span>
          </div>
        ))}
      </div>

      <div className="demo-controls">
        <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Replicas:</span>
        {[1, 2, 3, 5].map((n) => (
          <button
            key={n}
            className={`btn ${replicas === n ? 'btn--primary' : 'btn--secondary'}`}
            onClick={() => scale(n)}
          >
            {n}
          </button>
        ))}
      </div>

      <div
        style={{
          display: 'flex',
          gap: '0.75rem',
          flexWrap: 'wrap',
          marginTop: '1rem',
          transition: 'all 0.4s',
          opacity: isScaling ? 0.5 : 1,
        }}
      >
        {Array.from({ length: replicas }).map((_, i) => (
          <div
            key={i}
            style={{
              padding: '1rem 1.25rem',
              background: 'var(--color-bg)',
              border: '2px solid var(--color-devops)',
              borderRadius: 'var(--radius-sm)',
              textAlign: 'center',
              minWidth: '100px',
            }}
          >
            <div style={{ fontSize: '1.5rem' }}>📦</div>
            <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>pod-{i + 1}</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--color-success)' }}>Running</div>
          </div>
        ))}
      </div>

      <FeynmanBox type="technical">
        Image = read-only layers (Union FS). Container = writable layer + image.
        K8s Deployment kontroliše desired replicas; HPA automatski skalira po CPU/memoriji.
      </FeynmanBox>
    </div>
  )
}
