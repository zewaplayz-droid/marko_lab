import { Fragment, useState, useCallback } from 'react'
import { FeynmanBox } from '@/components/FeynmanBox'
import type { PipelineStage } from '@/types'

const INITIAL_STAGES: PipelineStage[] = [
  { id: 'commit', name: 'Commit', description: 'git push origin main', tools: ['Git'], status: 'idle' },
  { id: 'build', name: 'Build', description: 'npm run build', tools: ['Vite', 'Docker'], status: 'idle' },
  { id: 'test', name: 'Test', description: 'npm test + lint', tools: ['Vitest', 'ESLint'], status: 'idle' },
  { id: 'deploy', name: 'Deploy', description: 'kubectl apply -f', tools: ['K8s', 'ArgoCD'], status: 'idle' },
]

const STAGE_ICONS: Record<string, string> = {
  commit: '📝',
  build: '🔨',
  test: '🧪',
  deploy: '🚀',
}

export function CicdDemo() {
  const [stages, setStages] = useState<PipelineStage[]>(INITIAL_STAGES)
  const [isRunning, setIsRunning] = useState(false)
  const [logs, setLogs] = useState<string[]>([])

  const runPipeline = useCallback(async () => {
    setIsRunning(true)
    setLogs([])
    setStages(INITIAL_STAGES.map((s) => ({ ...s, status: 'idle' as const })))

    for (const stage of INITIAL_STAGES) {
      setStages((prev) =>
        prev.map((s) => (s.id === stage.id ? { ...s, status: 'running' } : s))
      )
      setLogs((prev) => [...prev, `▶ ${stage.name}: ${stage.description}`])

      await new Promise((r) => setTimeout(r, 1200))

      const success = Math.random() > 0.05
      setStages((prev) =>
        prev.map((s) =>
          s.id === stage.id ? { ...s, status: success ? 'success' : 'failed' } : s
        )
      )
      setLogs((prev) => [
        ...prev,
        success ? `✓ ${stage.name} completed` : `✗ ${stage.name} FAILED`,
      ])

      if (!success) {
        setIsRunning(false)
        return
      }
    }

    setLogs((prev) => [...prev, '🎉 Pipeline uspešno završen!'])
    setIsRunning(false)
  }, [])

  return (
    <div className="demo-panel">
      <h3>🔬 Interaktivni demo — CI/CD Pipeline</h3>

      <FeynmanBox type="analogy">
        Svaki push na main je kao paket na traci: proveri se, testira, pakuje i šalje korisnicima —
        automatski, bez ručnog rada.
      </FeynmanBox>

      <div className="demo-controls">
        <button className="btn btn--primary" onClick={runPipeline} disabled={isRunning}>
          {isRunning ? 'Pipeline radi...' : '▶ Pokreni pipeline'}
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
              <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>
                {stage.tools.join(', ')}
              </span>
            </div>
            {i < stages.length - 1 && <span className="pipeline-arrow">→</span>}
          </Fragment>
        ))}
      </div>

      <div
        className="output-stream"
        style={{ marginTop: '1rem', maxHeight: '150px', overflow: 'auto', fontSize: '0.8rem' }}
      >
        {logs.length === 0 ? 'Pritisni "Pokreni pipeline" za simulaciju...' : logs.join('\n')}
      </div>

      <FeynmanBox type="technical">
        CI = automated build + test on every merge. CD = automated deploy to staging/prod.
        GitHub Actions, GitLab CI, i Jenkins su popularni CI/CD engine-i.
      </FeynmanBox>
    </div>
  )
}
