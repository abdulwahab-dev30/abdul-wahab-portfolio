import { useState, useRef, useEffect } from 'react'
import { email, github, journey, skills } from '../content'
import { Monogram, Star } from './Marks'

const story = 'I like the part of development where a complicated process becomes a simple screen.'

export function About() {
  return (
    <section className="about chapter" id="about" tabIndex={-1} aria-labelledby="about-title">
      <div className="shell">
        <h2 className="eyebrow" id="about-title">About me</h2>
        <p className="manifesto" aria-label={story}>
          {story.split(' ').map((word, i) => (
            <span aria-hidden="true" key={i}>{word}{' '}</span>
          ))}
        </p>
        <div className="journey">
          <h3 className="display reveal">My <em>journey.</em></h3>
          <ol>
            {journey.map(({title, description}) =>
              <li key={title}>
                <Star />
                <h4>{title}</h4>
                <p>{description}</p>
              </li>
            )}
          </ol>
        </div>
      </div>
    </section>
  )
}

export function Expertise() {
  const [active, setActive] = useState<number | null>(0)
  const [hover, setHover] = useState<number | null>(null)
  const idx = hover ?? active ?? 0
  return (
    <section id="expertise" className="chapter expertise" aria-labelledby="expertise-title" tabIndex={-1}>
      <div className="shell expertise-inner">
        <div>
          <p className="eyebrow">Skills &amp; services</p>
          <h2 className="display reveal" id="expertise-title">Technical<br/><em>expertise.</em></h2>
          <svg className="orbits" viewBox="-170 -170 340 340" fill="none" aria-hidden="true">
            {Array.from({ length: 30 }, (_, i) =>
              <ellipse key={i} rx={48 + idx * 10} ry="142"
                style={{transform: `rotate(${i * (4 + idx * .78) - idx * 24}deg) translateX(${(idx % 3) * 8}px)`}}/>
            )}
          </svg>
        </div>
        <div className="disciplines" onPointerLeave={() => setHover(null)}>
          {skills.map(([name, tech, service], i) =>
            <div className="discipline" key={name} onPointerEnter={e => { if (e.pointerType === 'mouse') setHover(i) }}>
              <h3><button aria-expanded={active === i} aria-controls={`skills-${i}`}
                onClick={() => setActive(active === i ? null : i)}>
                <span>{name}</span><span className="plus" aria-hidden="true" />
              </button></h3>
              <div className="skill-info" aria-hidden={active !== i} id={`skills-${i}`}>
                <div><p>{tech}</p><p>{service}</p></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function CopyEmail() {
  const [label, setLabel] = useState('Copy email')
  const timer = useRef<number>(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setLabel('Email copied')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(document.getElementById('email')!)
      const selection = window.getSelection()
      selection?.removeAllRanges()
      selection?.addRange(range)
      setLabel('Email selected')
    }
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setLabel('Copy email'), 2200)
  }
  return <button className="text-link" aria-live="polite" onClick={copy}>{label}</button>
}

export function Contact() {
  return (
    <footer id="contact" className="contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="horizon" aria-hidden="true"><div /><Star /></div>
      <div className="shell">
        <div className="outro">
          <p className="eyebrow">Get in touch</p>
          <h2 id="contact-title" className="display reveal">Let’s <em>talk.</em></h2>
          <a href={`mailto:${email}`} id="email" className="email">{email}</a>
          <div className="links">
            <CopyEmail /><a className="text-link" href={github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
        <div className="credits">
          <a href="#home" aria-label="Abdul Wahab, home"><Monogram /></a>
          <span>© {new Date().getFullYear()} Abdul Wahab</span>
          <a className="text-link" href="#home">Back to top</a>
        </div>
      </div>
    </footer>
  )
}
