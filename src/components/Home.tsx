import { useEffect, useRef, useState } from 'react'
import { sections } from '../content'
import { Globe, Monogram, Star, Tiles } from './Marks'
import { Sculpture } from './Sculpture'

export function Header() {
  const bar = useRef<HTMLElement>(null)
  const menu = useRef<HTMLDialogElement>(null)
  const [active, setActive] = useState<string>('home')

  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id)!)
    let selected = 'home'
    function update() {
      bar.current?.classList.toggle('compact', scrollY > 30)
      const current = targets.filter(el => el.getBoundingClientRect().top <= innerHeight * .42).pop()
      if (current && selected !== current.id) {
        selected = current.id
        setActive(selected)
      }
    }
    const wide = matchMedia('(min-width: 761px)')
    const close = () => { if (wide.matches) menu.current?.close() }
    wide.addEventListener('change', close)
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      wide.removeEventListener('change', close)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const links = (mobile = false) => sections.slice(0, mobile ? 5 : 4).map(([id, title]) =>
    <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
      onClick={() => menu.current?.close()}>{title}</a>)

  return (
    <header className="header" ref={bar}>
      <div className="shell header-inner">
        <a href="#home" aria-label="Abdul Wahab, home" className="logo"><Monogram /></a>
        <nav className="desktop-nav" aria-label="Primary">{links()}</nav>
        <div className="header-actions">
          <a className="contact-link magnet" href="#contact" aria-current={active === 'contact' ? 'location' : undefined}><Star />Let’s talk</a>
          <button className="menu-launch" aria-label="Open navigation" aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}><span /><span /></button>
        </div>
      </div>
      <dialog className="menu" aria-label="Site navigation" ref={menu} data-lenis-prevent="">
        <div className="menu-top"><Monogram /><button aria-label="Close navigation" className="close" onClick={() => menu.current?.close()} /></div>
        <nav aria-label="Mobile navigation">{links(true)}</nav>
      </dialog>
    </header>
  )
}

const pakistanTime = new Intl.DateTimeFormat('en-US', {
  hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Asia/Karachi',
})
function LocalTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 15000)
    return () => clearInterval(timer)
  }, [])
  return (
    <div className="location">
      <Globe /><span>Pakistan</span><span className="separator" aria-hidden="true" />
      <time dateTime={now.toISOString()}>{pakistanTime.format(now)} PKT</time>
    </div>
  )
}

type HeroProps = { motion: boolean; reduced: boolean; toggle: () => void }

export function Hero({ motion, reduced, toggle }: HeroProps) {
  return (
    <section id="home" className="hero" aria-labelledby="name" tabIndex={-1}>
      <div className="shell hero-inner">
        <Sculpture motion={motion} />
        <div className="intro">
          <p className="eyebrow intro-label">Full-stack developer</p>
          <h1 id="name" aria-label="Abdul Wahab">
            <span className="line"><span>Abdul</span></span>{' '}
            <span className="line surname"><span><em>Wahab</em><b>.</b></span></span>
          </h1>
          <p className="statement">I build web and mobile apps, from the interface to the APIs behind it.</p>
          <a href="#work" className="primary magnet"><Tiles />Explore my work</a>
        </div>
        <div className="hero-meta">
          <a href="#about" className="scroll-cue"><span className="mouse" aria-hidden="true" />Scroll to explore</a>
          <span className="hairline" />
          <LocalTime />
          {!reduced && <button type="button" onClick={toggle} className="motion-toggle"
            aria-label={motion ? 'Pause motion' : 'Enable motion'} title={motion ? 'Pause motion' : 'Enable motion'}>
            <span className={motion ? 'pause-icon' : 'play-icon'} />
          </button>}
        </div>
      </div>
    </section>
  )
}
