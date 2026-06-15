import { useState, useMemo } from 'react'
import { glossaryTerms } from '@/data/glossary'
import { FeynmanBox } from '@/components/FeynmanBox'
import type { LabCategory } from '@/types'

type FilterCategory = LabCategory | 'general' | 'all'

export function GlossaryPage() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<FilterCategory>('all')
  const [selectedId, setSelectedId] = useState<string | null>(glossaryTerms[0]?.id ?? null)

  const filtered = useMemo(() => {
    return glossaryTerms.filter((t) => {
      const matchesSearch =
        !search ||
        t.term.toLowerCase().includes(search.toLowerCase()) ||
        t.feynmanSimple.toLowerCase().includes(search.toLowerCase())
      const matchesFilter = filter === 'all' || t.category === filter
      return matchesSearch && matchesFilter
    })
  }, [search, filter])

  const selected = glossaryTerms.find((t) => t.id === selectedId) ?? filtered[0]

  const filters: { id: FilterCategory; label: string }[] = [
    { id: 'all', label: 'Sve' },
    { id: 'llm', label: 'LLM' },
    { id: 'devops', label: 'DevOps' },
    { id: 'mlops', label: 'MLOps' },
    { id: 'general', label: 'General' },
  ]

  return (
    <>
      <header className="page-header">
        <span className="badge badge--glossary">glossary</span>
        <h1>Feynman Glossary</h1>
        <p>
          Svaki termin objašnjen na tri nivoa: jednostavno, analogija, i tehnički detalj.
          Feynman metoda — ako ne možeš objasniti jednostavno, ne razumeš dovoljno duboko.
        </p>
      </header>

      <div className="glossary-search">
        <input
          className="input-field"
          placeholder="Pretraži termine..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="glossary-filters">
        {filters.map((f) => (
          <button
            key={f.id}
            className={`filter-chip ${filter === f.id ? 'filter-chip--active' : ''}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '1.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {filtered.map((t) => (
            <button
              key={t.id}
              className={`nav-item ${selected?.id === t.id ? 'nav-item--active' : ''}`}
              style={{ borderLeft: 'none', borderRadius: 'var(--radius-sm)', textAlign: 'left' }}
              onClick={() => setSelectedId(t.id)}
            >
              {t.term}
            </button>
          ))}
        </div>

        {selected && (
          <div className="card" style={{ transform: 'none' }}>
            <span className={`badge badge--${selected.category === 'general' ? 'glossary' : selected.category}`}>
              {selected.category}
            </span>
            <h2 style={{ fontSize: '1.5rem', margin: '0.75rem 0' }}>{selected.term}</h2>

            <FeynmanBox type="simple">{selected.feynmanSimple}</FeynmanBox>
            <FeynmanBox type="analogy">{selected.feynmanAnalogy}</FeynmanBox>
            <FeynmanBox type="technical">{selected.technical}</FeynmanBox>

            {selected.relatedTerms.length > 0 && (
              <div className="atoms" style={{ marginTop: '1rem' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginRight: '0.5rem' }}>
                  Povezano:
                </span>
                {selected.relatedTerms.map((rt) => (
                  <span key={rt} className="atom-tag">
                    {rt}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  )
}
