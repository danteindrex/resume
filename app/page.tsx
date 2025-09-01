import Portfolio from '@/components/Portfolio'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import Experience from '@/components/Experience'
import Contact from '@/components/Contact'
import Education from '@/components/Education'

export default function Home() {
  return (
    <main className="relative w-full min-h-screen overflow-x-hidden">
      <Portfolio />
      <Projects />
      <Skills />
      <Experience />
      <Education />
      <Contact />
    </main>
  )
}