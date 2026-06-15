import { Link } from 'react-router-dom'
import { categoryMeta } from '@/data/labs'
import type { LabCategory } from '@/types'

const categories: LabCategory[] = ['llm', 'devops', 'mlops', 'glossary']

export function HomePage() {
  return (
    <div>
      <div className="home-hero">
        <h1>Marko Lab</h1>
        <p>
          Interaktivni learning lab za AI/LLM, DevOps i MLOps. Uči atom po atom koristeći
          Feynman metodu — objasni jednostavno, testiraj duboko.
        </p>
      </div>

      <div className="category-cards">
        {categories.map((cat) => {
          const meta = categoryMeta[cat]
          return (
            <Link key={cat} to={`/${cat}`} className="category-card">
              <div className="icon">{meta.icon}</div>
              <h2>{meta.label}</h2>
              <p>{meta.description}</p>
            </Link>
          )
        })}
      </div>

      <div className="feynman-method">
        <h2>Feynman metoda učenja</h2>
        <ol className="feynman-steps">
          <li>Izaberi koncept i objasni ga jednostavnim jezikom (kao detetu od 12 godina)</li>
          <li>Identifikuj praznine — gde zapinješ, tu ne razumeš dovoljno</li>
          <li>Pojednostavi i koristi analogije iz svakodnevnog života</li>
          <li>Organizuj znanje u atomske jedinice i poveži ih u veći sistem</li>
        </ol>
      </div>
    </div>
  )
}
