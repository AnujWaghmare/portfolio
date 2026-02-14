import Hero from '@/components/Hero'
import Artworks from '@/components/Artworks'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import Hackathons from '@/components/Hackathons'
import Achievements from '@/components/Achievements'
import About from '@/components/About'
import Contact from '@/components/Contact'
import ThemeToggle from '@/components/ThemeToggle'
import Stars from '@/components/Stars'
import FloatingAlien from '@/components/FloatingAlien'

export default function Home() {
  return (
    <main>
      <Stars />
      <FloatingAlien />
      <ThemeToggle />
      <Hero />
      <Artworks />
      <Skills />
      <Projects />
      <Hackathons />
      <Achievements />
      <About />
      <Contact />
    </main>
  )
}
