import { Routes, Route, useParams } from 'react-router-dom'
import { Sidebar } from '@/components/Sidebar'
import { HomePage } from '@/pages/HomePage'
import { CategoryPage } from '@/pages/CategoryPage'
import { LabPage } from '@/pages/LabPage'
import { GlossaryPage } from '@/pages/GlossaryPage'
import './App.css'

export default function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/llm" element={<CategoryPage category="llm" />} />
          <Route path="/devops" element={<CategoryPage category="devops" />} />
          <Route path="/mlops" element={<CategoryPage category="mlops" />} />
          <Route path="/glossary" element={<GlossaryPage />} />
          <Route path="/:category/:labId" element={<LabRoute />} />
        </Routes>
      </main>
    </div>
  )
}

function LabRoute() {
  const { category = '', labId = '' } = useParams()
  return <LabPage category={category} labId={labId} />
}
