import { Hero } from './components/Hero'
import { NextSection } from './components/NextSection'

export default function App() {
  return (
    <div className="@container bg-white font-sans">
      <main className="pb-64">
        <Hero />
        <NextSection />
      </main>
    </div>
  )
}
