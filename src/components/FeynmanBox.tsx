import type { ReactNode } from 'react'
import type { LabCategory } from '@/types'

interface FeynmanBoxProps {
  type: 'simple' | 'analogy' | 'technical'
  children: ReactNode
}

const labels = {
  simple: 'Feynman — jednostavno',
  analogy: 'Feynman — analogija',
  technical: 'Tehnički detalj',
}

export function FeynmanBox({ type, children }: FeynmanBoxProps) {
  return (
    <div className={`feynman-box ${type === 'technical' ? 'technical-box' : ''}`}>
      <h4>{labels[type]}</h4>
      <p>{children}</p>
    </div>
  )
}

interface LabHeaderProps {
  title: string
  subtitle: string
  description: string
  category: LabCategory
  atoms: string[]
}

export function LabHeader({ title, subtitle, description, category, atoms }: LabHeaderProps) {
  return (
    <header className="page-header">
      <span className={`badge badge--${category}`}>{category}</span>
      <h1>{title}</h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>{subtitle}</p>
      <p>{description}</p>
      <div className="atoms">
        {atoms.map((atom) => (
          <span key={atom} className="atom-tag">
            {atom}
          </span>
        ))}
      </div>
    </header>
  )
}
