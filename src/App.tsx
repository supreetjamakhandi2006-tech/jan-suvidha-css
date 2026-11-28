import { Hero } from './components/Hero'
import FolderCards from './components/FolderCards'
import { NextSection } from './components/NextSection'

export default function App() {
  return (
    <div className="@container bg-white font-sans">
      <main className="pb-64">
        <Hero />
        <NextSection />
        <FolderCards />
      </main>
    </div>
  )
}
