import { Link } from 'react-router-dom'
import { labModules, categoryMeta } from '@/data/labs'
import type { LabCategory } from '@/types'

interface CategoryPageProps {
  category: LabCategory
}

export function CategoryPage({ category }: CategoryPageProps) {
  const meta = categoryMeta[category]
  const modules = labModules.filter((m) => m.category === category)

  return (
    <>
      <header className="page-header">
        <span className={`badge badge--${category}`}>
          {meta.icon} {meta.label}
        </span>
        <h1>{meta.label}</h1>
        <p>{meta.description}</p>
      </header>

      <div className="card-grid">
        {modules.map((mod) => (
          <Link key={mod.id} to={`/${category}/${mod.id}`} className="card" style={{ color: 'inherit' }}>
            <h3>{mod.title}</h3>
            <p>{mod.subtitle}</p>
            <p style={{ marginTop: '0.5rem' }}>{mod.description}</p>
            <div className="atoms">
              {mod.atoms.map((atom) => (
                <span key={atom} className="atom-tag">
                  {atom}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}
