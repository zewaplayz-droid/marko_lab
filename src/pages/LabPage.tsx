import { labModules } from '@/data/labs'
import { LabHeader } from '@/components/FeynmanBox'
import { TokenizationDemo } from '@/labs/llm/TokenizationDemo'
import { AttentionDemo } from '@/labs/llm/AttentionDemo'
import { InferenceDemo } from '@/labs/llm/InferenceDemo'
import { CicdDemo } from '@/labs/devops/CicdDemo'
import { ContainersDemo } from '@/labs/devops/ContainersDemo'
import { ObservabilityDemo } from '@/labs/devops/ObservabilityDemo'
import { MlPipelineDemo } from '@/labs/mlops/MlPipelineDemo'
import { ModelServingDemo } from '@/labs/mlops/ModelServingDemo'
import { RagDemo } from '@/labs/mlops/RagDemo'

const DEMO_MAP: Record<string, React.ComponentType> = {
  TokenizationDemo,
  AttentionDemo,
  InferenceDemo,
  CicdDemo,
  ContainersDemo,
  ObservabilityDemo,
  MlPipelineDemo,
  ModelServingDemo,
  RagDemo,
}

interface LabPageProps {
  category: string
  labId: string
}

export function LabPage({ category, labId }: LabPageProps) {
  const lab = labModules.find((m) => m.id === labId && m.category === category)

  if (!lab) {
    return (
      <div className="page-header">
        <h1>Lab nije pronađen</h1>
        <p>Proveri URL ili izaberi lab iz sidebar-a.</p>
      </div>
    )
  }

  const DemoComponent = DEMO_MAP[lab.demoComponent]

  return (
    <>
      <LabHeader
        title={lab.title}
        subtitle={lab.subtitle}
        description={lab.description}
        category={lab.category}
        atoms={lab.atoms}
      />
      {DemoComponent && <DemoComponent />}
    </>
  )
}
