import { useEffect, useState } from 'react'
import { Header, Hero } from './components/Home'
import { Monogram } from './components/Marks'
import { Contact } from './components/Chapters'
import { Toolkit } from './components/Toolkit'
import { Work } from './components/Work'
import { Story } from './components/Story'
import { useMagnets, useNavigation, useReducedMotion, useStoryMotion } from './hooks/motion'

export function App() {
  const reduced = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const motion = !reduced && !paused
  const [entering, setEntering] = useState(() => motion && !location.hash && scrollY === 0)

  useNavigation(motion)
  useStoryMotion(motion)
  useMagnets(motion)

  useEffect(() => {
    const id = location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
    const done = window.setTimeout(() => setEntering(false), 2100)
    return () => clearTimeout(done)
  }, [])

  return (
    <div className={`page${motion ? '' : ' still'}${motion && entering ? ' entering' : ''}`}>
      <a className="skip" href="#main">Skip to content</a>
      {motion && entering && <div className="loader" aria-hidden="true"><Monogram /><i/></div>}
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero motion={motion} reduced={reduced} toggle={() => setPaused(!paused)} />
        <Story motion={motion} />
        <Toolkit motion={motion} />
        <Work motion={motion} />
      </main>
      <Contact />
    </div>
  )
}
