import { Fragment, useState, useCallback } from 'react'
import { FeynmanBox } from '@/components/FeynmanBox'
import type { PipelineStage } from '@/types'

const ML_STAGES: PipelineStage[] = [
  { id: 'data', name: 'Data Prep', description: 'Čišćenje i validacija', tools: ['Pandas', 'DVC'], status: 'idle' },
  { id: 'features', name: 'Features', description: 'Inženjering obeležja', tools: ['Feast', 'Spark'], status: 'idle' },
  { id: 'train', name: 'Training', description: 'Treniranje modela', tools: ['PyTorch', 'MLflow'], status: 'idle' },
  { id: 'eval', name: 'Evaluation', description: 'Metrike i validacija', tools: ['W&B', 'TensorBoard'], status: 'idle' },
  { id: 'register', name: 'Registry', description: 'Verzionisanje modela', tools: ['MLflow', 'W&B'], status: 'idle' },
]

const STAGE_ICONS: Record<string, string> = {
  data: '📊',
  features: '🔧',
  train: '🏋️',
  eval: '📈',
  register: '📦',
}

export function MlPipelineDemo() {
  const [stages, setStages] = useState<PipelineStage[]>(ML_STAGES)
  const [isRunning, setIsRunning] = useState(false)
  const [metrics, setMetrics] = useState<{ accuracy: number; loss: number; f1: number } | null>(null)

  const runPipeline = useCallback(async () => {
    setIsRunning(true)
    setMetrics(null)
    setStages(ML_STAGES.map((s) => ({ ...s, status: 'idle' as const })))

    for (const stage of ML_STAGES) {
      setStages((prev) =>
        prev.map((s) => (s.id === stage.id ? { ...s, status: 'running' } : s))
      )
      await new Promise((r) => setTimeout(r, 1000))
      setStages((prev) =>
        prev.map((s) => (s.id === stage.id ? { ...s, status: 'success' } : s))
      )
    }

    setMetrics({
      accuracy: 0.942 + Math.random() * 0.03,
      loss: 0.12 + Math.random() * 0.05,
      f1: 0.91 + Math.random() * 0.04,
    })
    setIsRunning(false)
  }, [])

  return (
    <div className="demo-panel">
      <h3>🔬 Interaktivni demo — ML Pipeline</h3>

      <FeynmanBox type="simple">
        ML pipeline je automatizovana fabrika: ulaz su podaci, izlaz je verzionisani model spreman
        za deploy. Svaki korak je reproduktibilan.
      </FeynmanBox>

      <div className="demo-controls">
        <button className="btn btn--primary" onClick={runPipeline} disabled={isRunning}>
          {isRunning ? 'Trenira...' : '▶ Pokreni ML pipeline'}
        </button>
      </div>

      <div className="pipeline-viz">
        {stages.map((stage, i) => (
          <Fragment key={stage.id}>
            <div className="pipeline-stage">
              <div className={`pipeline-node pipeline-node--${stage.status}`}>
                {STAGE_ICONS[stage.id]}
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{stage.name}</span>
            </div>
            {i < stages.length - 1 && <span className="pipeline-arrow">→</span>}
          </Fragment>
        ))}
      </div>

      {metrics && (
        <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1.25rem' }}>
          {Object.entries(metrics).map(([key, val]) => (
            <div key={key} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', color: 'var(--color-mlops)' }}>
                {val.toFixed(3)}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>
                {key}
              </div>
            </div>
          ))}
        </div>
      )}

      <FeynmanBox type="technical">
        MLOps pipeline: data versioning (DVC) → feature store → experiment tracking (MLflow) →
        model registry → automated retraining triggers (CT — Continuous Training).
      </FeynmanBox>
    </div>
  )
}
