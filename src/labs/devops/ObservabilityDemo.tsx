import { useState, useEffect } from 'react'
import { FeynmanBox } from '@/components/FeynmanBox'

interface Metric {
  name: string
  value: number
  unit: string
  color: string
  threshold: number
}

const INITIAL_METRICS: Metric[] = [
  { name: 'CPU', value: 35, unit: '%', color: 'var(--color-devops)', threshold: 80 },
  { name: 'Memory', value: 62, unit: '%', color: 'var(--color-llm)', threshold: 85 },
  { name: 'Request/s', value: 120, unit: 'req/s', color: 'var(--color-mlops)', threshold: 500 },
  { name: 'P99 latency', value: 145, unit: 'ms', color: 'var(--color-glossary)', threshold: 300 },
]

export function ObservabilityDemo() {
  const [metrics, setMetrics] = useState(INITIAL_METRICS)
  const [logs, setLogs] = useState<string[]>([
    '[INFO] Server started on :3000',
    '[INFO] Health check OK',
  ])
  const [alertActive, setAlertActive] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) =>
        prev.map((m) => ({
          ...m,
          value: Math.max(5, Math.min(m.threshold + 20, m.value + (Math.random() - 0.5) * 15)),
        }))
      )

      const logTypes = ['[INFO]', '[DEBUG]', '[WARN]', '[INFO]']
      const messages = [
        'Request handled 200 OK',
        'Cache hit ratio 0.87',
        'Slow query detected (>100ms)',
        'Connection pool: 12/50 active',
      ]
      const idx = Math.floor(Math.random() * logTypes.length)
      const time = new Date().toISOString().slice(11, 19)
      setLogs((prev) => [...prev.slice(-8), `${time} ${logTypes[idx]} ${messages[idx]}`])
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const cpuHigh = metrics.find((m) => m.name === 'CPU')!.value > 75
    setAlertActive(cpuHigh)
  }, [metrics])

  return (
    <div className="demo-panel">
      <h3>🔬 Interaktivni demo — Observability (3 stuba)</h3>

      <FeynmanBox type="analogy">
        Observability je kao kontrolna tabla u avionu: metri pokazuju brzinu, logovi su crna kutija,
        trace-ovi prate put jednog zahteva kroz sistem.
      </FeynmanBox>

      {alertActive && (
        <div
          style={{
            padding: '0.75rem 1rem',
            background: 'color-mix(in srgb, var(--color-error) 15%, transparent)',
            border: '1px solid var(--color-error)',
            borderRadius: 'var(--radius-sm)',
            marginBottom: '1rem',
            fontSize: '0.85rem',
          }}
        >
          🚨 ALERT: CPU &gt; 75% — PagerDuty notifikacija poslata
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div>
          <strong style={{ fontSize: '0.85rem' }}>📊 Metrics</strong>
          {metrics.map((m) => (
            <div key={m.name} className="metric-bar" style={{ marginTop: '0.5rem' }}>
              <span className="bar-label">{m.name}</span>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{
                    width: `${Math.min(100, (m.value / m.threshold) * 100)}%`,
                    background: m.value > m.threshold * 0.9 ? 'var(--color-error)' : m.color,
                  }}
                />
              </div>
              <span className="bar-value">
                {Math.round(m.value)}
                {m.unit}
              </span>
            </div>
          ))}
        </div>

        <div>
          <strong style={{ fontSize: '0.85rem' }}>📋 Logs (live)</strong>
          <div
            className="output-stream"
            style={{ marginTop: '0.5rem', maxHeight: '180px', overflow: 'auto', fontSize: '0.75rem' }}
          >
            {logs.join('\n')}
          </div>
        </div>
      </div>

      <FeynmanBox type="technical">
        Prometheus skuplja metrike, Grafana vizualizuje, Loki/ELK za logove, Jaeger/Tempo za
        distributed tracing. SLI/SLO/SLA definišu pouzdanost servisa.
      </FeynmanBox>
    </div>
  )
}
