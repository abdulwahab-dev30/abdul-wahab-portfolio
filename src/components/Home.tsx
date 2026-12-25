import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { sections } from '../content'
import { Globe, Monogram, Star } from './Marks'


export function Header() {
  const bar = useRef<HTMLElement>(null)
  const menu = useRef<HTMLDialogElement>(null)
  const [active, setActive] = useState<string>('home')

  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id)!)
    let selected = 'home'
    function update() {
      bar.current?.classList.toggle('compact', scrollY > 30)
      bar.current?.style.setProperty('--scroll-progress', String(Math.max(0,Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))))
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
      <div className="reading-progress" aria-hidden="true"/>
      <nav className="chapter-rail" aria-label="Scroll chapters">
        {sections.map(([id,title])=><a key={id} href={'#'+id} aria-label={title+' chapter'} aria-current={active===id?'location':undefined}><span/></a>)}
      </nav>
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

function MonogramSculpture() {
  return <div className="signature-object" aria-hidden="true">
    <div className="signature-turn">
      {Array.from({length:13},(_,i)=><div key={i} className={'signature-layer'+(i===12?' front':i===0?' back':'')} style={{'--depth':(i-6)*2.8+'px','--shade':i%3} as React.CSSProperties}><Monogram/></div>)}
    </div>
  </div>
}

export function Hero({ motion, reduced, toggle }: HeroProps) {
  const host=useRef<HTMLElement>(null)
  useLayoutEffect(()=>{
    if(!motion || !host.current)return
    const element=host.current
    const context=gsap.context(()=>{
      const tl=gsap.timeline({scrollTrigger:{trigger:element,start:'top top',end:'bottom bottom',scrub:.45}})
      tl.to('.signature-name .hero-glyph',{yPercent:(i)=>Math.sin(i*1.2)*180-120,xPercent:(i)=>Math.cos(i*.83)*70,rotate:(i)=>Math.sin(i)*48,opacity:0,stagger:.033,duration:.9},0)
        .fromTo('.signature-role .role-letter',{yPercent:130,rotate:(i)=>Math.cos(i)*35,opacity:0},{yPercent:0,rotate:0,opacity:1,stagger:.027,duration:.62,ease:'power3.out'},.4)
        .to('.signature-object',{rotateZ:-15,scale:1.14,xPercent:-3,duration:1.1,ease:'power2.inOut'},0)
        .to('.signature-name',{opacity:0,duration:.2},.8)
        .to('.hero-glass-bg',{xPercent:-8,scale:1.18,rotate:8,duration:1.2},0)
        .to('.signature-role .role-letter',{yPercent:(i)=>Math.sin(i*.7)*200+90,xPercent:(i)=>Math.sin(i*1.2)*110,rotation:(i)=>Math.cos(i)*42,opacity:0,duration:.5,stagger:.017},1.65)
        .to('.signature-object',{scale:3.8,rotateZ:110,opacity:0,duration:.73},1.55)
        .to('.hero-glass-bg',{scale:1.55,opacity:.12,duration:.7},1.55)
    },element)
    return()=>context.revert()
  },[motion])
  const role=(word:string)=>Array.from(word).map((c,i)=><span className="role-letter" aria-hidden="true" key={i}>{c===' '?'\u00a0':c}</span>)
  return (
    <section id="home" ref={host} className={'signature-hero'+(motion?' animated':'')} aria-labelledby="name" tabIndex={-1}>
      <div className="signature-sticky">
        <div className="hero-glass-bg" aria-hidden="true"><i/><i/><i/></div>
        <div className="signature-inner">
          <div className="signature-small"><span>Abdul Wahab</span><span>Full-stack &amp; mobile developer</span></div>
          <h1 className="signature-name" id="name" aria-label="Abdul Wahab">
            <span className="signature-row">{Array.from("abdul").map((c,i)=><span className="hero-glyph" key={i} aria-hidden="true">{c}</span>)}</span>
            <span className="signature-row">{Array.from("wahab").map((c,i)=><span className="hero-glyph" key={i} aria-hidden="true">{c}</span>)}<span className="hero-glyph signature-period" aria-hidden="true">.</span></span>
          </h1>
          <div className="signature-role" aria-label="Full-stack developer"><div>{role('full-stack')}</div><div>{role('developer')}</div><span>web · mobile · systems</span></div>
          <MonogramSculpture/>
        </div>
        <div className="signature-footer">
          <a href="#about" className="signature-scroll magnet"><span className="signature-down">↓</span><span>Scroll to explore</span></a>
          <span className="signature-location"><LocalTime/></span>
          <div className="signature-actions"><a href="#work" className="signature-work magnet">Selected work</a>{!reduced && <button type="button" onClick={toggle} className="motion-toggle" aria-label={motion?'Pause motion':'Enable motion'} title={motion?'Pause motion':'Enable motion'}><span className={motion?'pause-icon':'play-icon'}/></button>}</div>
        </div>
      </div>
    </section>
  )
}
