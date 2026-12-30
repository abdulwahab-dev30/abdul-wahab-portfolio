import { useEffect, useRef, useState } from 'react'
import { email, github, skills } from '../content'
import { DotLabel, Arrow } from './Controls'

// Use dated project milestones where employment start dates are unavailable.
const chapters = [
  {
    date:'30 December', year:'2026', color:'#6386d3',
    title:'LastSeat, MetaLens & AutoQA', place:'C#/.NET, C++/WASM, Python',
    copy:'I explored server-side concurrency, local image privacy and repeatable QA evidence in three personal projects. Each has a public demo or sample report.',
  },
  {
    date:'27 December', year:'2026', color:'#ff8044',
    title:'Pulsekit', place:'React, TypeScript and FastAPI',
    copy:'I built an interactive API troubleshooting lab to test HTTP errors, latency and webhook signatures. The demo records requests and rejects duplicate events.',
  },
  {
    date:'December', year:'2026', color:'#e0984d',
    title:'Mobile development', place:'IVT Technologies',
    copy:'I work remotely on Flutter apps. Lately I’ve been refining sign-up screens and connecting push notifications so people see updates on their phones.',
  },
  {
    date:'15 November', year:'2026', color:'#759bd5',
    title:'AI Lead Finder', place:'React and FastAPI',
    copy:'I wanted to spend less time sorting through the same websites. I built a workspace that flags duplicates, saves sources and tracks follow-ups.',
  },
  {
    date:'4 November', year:'2026', color:'#7abb87',
    title:'My Finance', place:'Web and Android',
    copy:'I turned my own expense tracking into an app. Importing a NayaPay statement now puts spending, transfers and account balances in one place.',
  },
  {
    date:'1 November', year:'2026', color:'#bc87ce',
    title:'My Pakistan Trips', place:'Travel platform',
    copy:'I built a site for a travel team in Pakistan. Visitors can compare tours and ask about a route while the team updates prices and itineraries.',
  },
  {
    date:'March', year:'2026', color:'#c7c45e',
    title:'Visual development', place:'Bubble.io and Webflow',
    copy:'I built responsive pages and worked out how bookings move through an app, from a request on a form to a scheduled job and an invoice.',
  },
]

function two(n:number) {return String(n).padStart(2,'0')}

export function Skills(){
  return <section className="skill-section" id="skills" tabIndex={-1} aria-labelledby="skills-title">
    <div className="wrap">
      <DotLabel>Toolkit / 3 years of experience</DotLabel>
      <h2 id="skills-title">Tools I build with.</h2>
      <p className="skills-intro">From no-code platforms to traditional full-stack engineering, I choose the right tools for the product.</p>
      <div className="skill-grid">{skills.map(([name,tech,detail],index)=><article key={name} className="skill-card">
        <span className="skill-number">{two(index+1)}</span>
        <h3>{name}</h3>
        <p>{detail}</p>
        <ul>{tech.split(', ').map(t=><li key={t}>{t}</li>)}</ul>
      </article>)}</div>
      <div className="confidential-note"><strong>Confidential client work</strong><p>My professional experience includes many client projects that cannot be published here. I can discuss my role and approved examples during an interview.</p></div>
    </div>
  </section>
}

export function Story(){
  const [current,setCurrent]=useState(0)
  const section=useRef<HTMLElement>(null)
  const chapter=chapters[current]
  useEffect(()=>{
    const node=section.current!
    const list=Array.from(node.querySelectorAll<HTMLElement>('.event'))
    const dial=node.querySelector<HTMLElement>('.dial')!
    let frame=0
    const track=()=>{
      frame=0
      const rect=node.getBoundingClientRect()
      if(rect.bottom<0 || rect.top>innerHeight) return
      const marker=innerHeight*(matchMedia('(max-width: 760px)').matches ? .6 : .49)
      const points=list.map(row=>row.getBoundingClientRect().top)
      const progress=Math.min(1,Math.max(0,(marker-points[0])/(points[points.length-1]-points[0])))
      const closest=points.reduce((best,point,i)=>Math.abs(marker-point)<Math.abs(marker-points[best])?i:best,0)
      setCurrent(closest)
      node.style.setProperty('--progress',(progress*100)+'%')
      dial.style.setProperty('--turn',(-progress*160)+'deg')
    }
    const schedule=()=>{if(!frame) frame=requestAnimationFrame(track)}
    track()
    window.addEventListener('scroll',schedule,{passive:true})
    const resize=new ResizeObserver(schedule)
    resize.observe(node)
    return ()=>{
      cancelAnimationFrame(frame)
      resize.disconnect()
      window.removeEventListener('scroll',schedule)
    }
  },[])

  return <section ref={section} id="story" className="story" aria-labelledby="story-title" tabIndex={-1}
    style={{'--glow':chapter.color} as React.CSSProperties}>
    <div className="wrap timeline">
      <div className="dial">
        <div className="dial-face">
          <i className="ticks" aria-hidden="true"/>
          <DotLabel>My story</DotLabel>
          <h2 id="story-title">Let’s go back in time.</h2>
          <div className="year" aria-hidden="true">{chapter.year.split('').map((digit,i)=>
            <span key={i+'-'+digit}><b style={{animationDelay:(i*.09)+'s'}}>{digit}</b></span>)}</div>
          <p className="month" key={chapter.date}>{chapter.date} {chapter.year}</p>
          <div className="indicator" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>
            </svg>
            <span key={current}>{two(current+1)} / {two(chapters.length)}</span><i/>
          </div>
        </div>
      </div>
      <ol className="events">
        {chapters.map((item,i)=><li key={item.title} className={'event'+(current===i?' now':'')}>
          <p>{item.date} {item.year}</p>
          <h3>{item.title}</h3>
          <strong>{item.place}</strong>
          <p>{item.copy}</p>
        </li>)}
      </ol>
    </div>
  </section>
}

export function Contact(){
  const [feedback,setFeedback]=useState('')
  const address=useRef<HTMLAnchorElement>(null)
  useEffect(()=>{
    if (!feedback) return
    const clear=window.setTimeout(()=>setFeedback(''),3200)
    return ()=>clearTimeout(clear)
  },[feedback])
  const copy=async()=>{
    try {await navigator.clipboard.writeText(email);setFeedback('Email copied')}
    catch {
      const range=new Range()
      range.selectNodeContents(address.current!)
      const selection=window.getSelection()
      selection?.removeAllRanges()
      selection?.addRange(range)
      setFeedback('Email selected for copying')
    }
  }
  return <footer id="contact" tabIndex={-1}>
    <div className="wrap">
      <div className="cta">
        <DotLabel>Available for new projects</DotLabel>
        <h2>Got a project?<br/><span>Let’s build it together.</span></h2>
        <p>Tell me what you’re building, who it’s for and where you’d like some help.</p>
        <div className="email">
          <a ref={address} href={'mailto:'+email}>{email}</a>
          <button aria-label="Copy email address" onClick={copy}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6">
              <rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1"/>
            </svg>
          </button>
          <span role="status">{feedback}</span>
        </div>
      </div>
      <div className="credits">
        <span>© {new Date().getFullYear()} Abdul Wahab</span>
        <a href={github} target="_blank" rel="noreferrer">GitHub <Arrow angle={-45}/></a>
        <a href="https://www.linkedin.com/in/abdul-wahab-1451102b5/" target="_blank" rel="noreferrer">LinkedIn <Arrow angle={-45}/></a>
        <a href="#home">Back to top <Arrow angle={-90}/></a>
      </div>
    </div>
  </footer>
}
