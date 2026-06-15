import type { LabModule } from '@/types'

export const labModules: LabModule[] = [
  {
    id: 'tokenization',
    category: 'llm',
    title: 'Tokenizacija',
    subtitle: 'Atomi teksta za LLM',
    description:
      'Tekst se ne šalje modelu kao reči — deli se na tokene. Svaki token ima ID u vokabularu. Ovo utiče na cenu, brzinu i kontekst.',
    atoms: ['BPE', 'vokabular', 'subword', 'context window', 'token ID'],
    demoComponent: 'TokenizationDemo',
  },
  {
    id: 'attention',
    category: 'llm',
    title: 'Attention mehanizam',
    subtitle: 'Ko gleda koga u sekvenci',
    description:
      'Self-attention omogućava svakom tokenu da "gleda" sve ostale i izračuna koliko su relevantni. Ovo je srž Transformer arhitekture.',
    atoms: ['Query', 'Key', 'Value', 'softmax', 'multi-head'],
    demoComponent: 'AttentionDemo',
  },
  {
    id: 'inference',
    category: 'llm',
    title: 'Inference pipeline',
    subtitle: 'Od prompta do odgovora',
    description:
      'Autoregresivno generisanje: model predviđa sledeći token, dodaje ga u kontekst, ponavlja dok ne stigne do stop tokena.',
    atoms: ['prompt', 'temperature', 'top-p', 'KV cache', 'latency'],
    demoComponent: 'InferenceDemo',
  },
  {
    id: 'cicd',
    category: 'devops',
    title: 'CI/CD pipeline',
    subtitle: 'Automatizacija isporuke',
    description:
      'Svaki commit pokreće build, testove i deploy. Cilj: brza, pouzdana isporuka softvera bez ručnih koraka.',
    atoms: ['commit', 'build', 'test', 'artifact', 'deploy'],
    demoComponent: 'CicdDemo',
  },
  {
    id: 'containers',
    category: 'devops',
    title: 'Kontejnerizacija',
    subtitle: 'Izolacija i portabilnost',
    description:
      'Docker pakuje aplikaciju sa svim zavisnostima u image. Kubernetes orkestrira više kontejnera u produkciji.',
    atoms: ['image', 'container', 'pod', 'registry', 'orchestration'],
    demoComponent: 'ContainersDemo',
  },
  {
    id: 'observability',
    category: 'devops',
    title: 'Observability',
    subtitle: 'Vidi šta se dešava u sistemu',
    description:
      'Logs, metrics i traces — tri stuba observability. Bez njih ne znaš zašto sistem pada ili usporava.',
    atoms: ['log', 'metric', 'trace', 'alert', 'SLA'],
    demoComponent: 'ObservabilityDemo',
  },
  {
    id: 'ml-pipeline',
    category: 'mlops',
    title: 'ML pipeline',
    subtitle: 'Od podataka do modela',
    description:
      'MLOps automatizuje data prep, training, evaluaciju i registraciju modela. Reproducibilnost je ključ.',
    atoms: ['dataset', 'feature', 'train', 'eval', 'registry'],
    demoComponent: 'MlPipelineDemo',
  },
  {
    id: 'model-serving',
    category: 'mlops',
    title: 'Model serving',
    subtitle: 'Model u produkciji',
    description:
      'Serving layer prima zahteve, radi inference, skalira pod opterećenjem. A/B testiranje i canary deploy su standard.',
    atoms: ['endpoint', 'batch', 'real-time', 'canary', 'rollback'],
    demoComponent: 'ModelServingDemo',
  },
  {
    id: 'rag',
    category: 'mlops',
    title: 'RAG arhitektura',
    subtitle: 'Retrieval + Generation',
    description:
      'Umesto da treniraš model na novim podacima, RAG prvo pretražuje bazu znanja, pa LLM generiše odgovor sa kontekstom.',
    atoms: ['embedding', 'vector DB', 'retrieval', 'chunk', 'grounding'],
    demoComponent: 'RagDemo',
  },
]

export const categoryMeta = {
  llm: {
    label: 'LLM Fundamentals',
    icon: '🧠',
    color: 'var(--color-llm)',
    description: 'Kako veliki jezički modeli rade na atomskom nivou',
  },
  devops: {
    label: 'DevOps',
    icon: '⚙️',
    color: 'var(--color-devops)',
    description: 'Automatizacija, infrastruktura i isporuka softvera',
  },
  mlops: {
    label: 'MLOps',
    icon: '🔄',
    color: 'var(--color-mlops)',
    description: 'Operacionalizacija ML modela u produkciji',
  },
  glossary: {
    label: 'Feynman Glossary',
    icon: '📖',
    color: 'var(--color-glossary)',
    description: 'Terminologija objašnjena jednostavno — atom po atom',
  },
} as const
