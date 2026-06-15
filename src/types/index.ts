export type LabCategory = 'llm' | 'devops' | 'mlops' | 'glossary'

export interface LabModule {
  id: string
  category: LabCategory
  title: string
  subtitle: string
  description: string
  atoms: string[]
  demoComponent: string
}

export interface GlossaryTerm {
  id: string
  term: string
  category: LabCategory | 'general'
  feynmanSimple: string
  feynmanAnalogy: string
  technical: string
  relatedTerms: string[]
}

export interface PipelineStage {
  id: string
  name: string
  description: string
  tools: string[]
  status: 'idle' | 'running' | 'success' | 'failed'
}

export interface TokenInfo {
  text: string
  id: number
  isSubword?: boolean
}

export interface AttentionWeight {
  from: string
  to: string
  weight: number
}
