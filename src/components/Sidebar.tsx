import type { CSSProperties } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { labModules, categoryMeta } from '@/data/labs'
import type { LabCategory } from '@/types'
import './Sidebar.css'

const categories: LabCategory[] = ['llm', 'devops', 'mlops', 'glossary']

export function Sidebar() {
  const location = useLocation()

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <Link to="/" className="sidebar-logo">
          <span className="logo-icon">⚛</span>
          <div>
            <strong>Marko Lab</strong>
            <small>AI Tech Stack</small>
          </div>
        </Link>
      </div>

      <nav className="sidebar-nav">
        {categories.map((cat) => {
          const meta = categoryMeta[cat]
          const modules = cat === 'glossary' ? [] : labModules.filter((m) => m.category === cat)
          const isActive = location.pathname.startsWith(`/${cat}`)

          return (
            <div key={cat} className="nav-section">
              <Link
                to={`/${cat}`}
                className={`nav-section-title ${isActive ? 'nav-section-title--active' : ''}`}
                style={{ '--section-color': meta.color } as CSSProperties}
              >
                <span>{meta.icon}</span>
                {meta.label}
              </Link>
              {modules.map((mod) => (
                <Link
                  key={mod.id}
                  to={`/${cat}/${mod.id}`}
                  className={`nav-item ${location.pathname === `/${cat}/${mod.id}` ? 'nav-item--active' : ''}`}
                >
                  {mod.title}
                </Link>
              ))}
            </div>
          )
        })}
      </nav>

      <div className="sidebar-footer">
        <p>Feynman metoda: uči atom po atom</p>
      </div>
    </aside>
  )
}
