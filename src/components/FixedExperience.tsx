import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { email, github, journey, projects, skills } from '../content'
import type { Project } from '../content'
import { Monogram } from './Marks'
import { Preview } from './Preview'

const chapters = [
  {id:'home',title:'Home',group:'home',theme:'dark'},
  {id:'about',title:'About',group:'about',theme:'light'},
  {id:'journey',title:'Visual development',group:'about',theme:'dark'},
  {id:'engineering',title:'Full-stack engineering',group:'about',theme:'gold'},
  {id:'integrations',title:'Mobile & systems',group:'about',theme:'dark'},
  {id:'expertise',title:'Toolkit',group:'expertise',theme:'light'},
  {id:'work',title:'My Pakistan Trips',group:'work',theme:'dark'},
  {id:'finance',title:'My Finance',group:'work',theme:'dark'},
  {id:'lead-finder',title:'AI Lead Finder',group:'work',theme:'dark'},
  {id:'contact',title:'Contact',group:'contact',theme:'light'},
] as const
const nav = [['Home',0],['About',1],['Toolkit',5],['Work',6],['Contact',9]] as const
const clamp=(n:number)=>Math.max(0,Math.min(chapters.length-1,n))
const hashIndex=()=>clamp(Math.max(0,chapters.findIndex(x=>x.id===location.hash.slice(1))))
const motionPreference=()=>matchMedia('(prefers-reduced-motion: reduce)').matches

function Words({text, className=''}:{text:string;className?:string}) {
  let count=0
  return <span className={'kinetic-words '+className} aria-label={text}>
    {text.split(' ').map((word,i)=><span className="kinetic-word" aria-hidden="true" key={i}>
      {Array.from(word).map((ch,j)=><span className="kinetic-letter" key={j} style={{'--i':count++,'--curve':Math.sin((count+1)*.9).toFixed(3)} as CSSProperties}>{ch}</span>)}
      {i<text.split(' ').length-1?'\u00a0':''}
    </span>)}
  </span>
}

function Identity({go}:{go:(n:number)=>void}) {
  return <div className="hero-film">
    <div className="hero-halo" aria-hidden="true"/>
    <div className="hero-outline" aria-hidden="true"><span/><span/><span/></div>
    <div className="hero-brand-mark" aria-hidden="true"><Monogram/></div>
    <p className="scene-kicker hero-kicker in-rise">Full-stack developer · Pakistan</p>
    <h1 className="hero-headline"><Words text="abdul"/><Words text="wahab." className="hero-second"/></h1>
    <p className="hero-tagline in-rise">I design and build meaningful digital experiences.</p>
    <div className="hero-cta in-rise"><button className="film-link" onClick={()=>go(6)}>Explore my work</button></div>
  </div>
}

function Statement() {
  return <div className="statement-film">
    <p className="scene-kicker in-rise">My approach</p>
    <div className="statement-graphic" aria-hidden="true"><span/><span/><span/></div>
    <h2 className="statement-title">
      <Words text="Making"/><Words text="the complex" className="statement-mid"/><Words text="feel simple." className="serif-accent"/>
    </h2>
    <p className="scene-description in-rise">From the first interaction to the logic behind it.</p>
  </div>
}
const journeyWords=[
  ['It began with','visual','development.'],
  ['Then came','full-stack','engineering.'],
  ['Today I connect','web, mobile','and systems.'],
]
function Journey({index}:{index:number}) {
  const i=index-2,step=journey[i]
  return <div className={'journey-film-fixed journey-'+i}>
    <p className="scene-kicker in-rise">My journey · {step.title}</p>
    <div className="journey-art" aria-hidden="true">
      <svg viewBox="0 0 540 540">
        {i===0?Array.from({length:12},(_,j)=><rect x={65+j*10} y={65+j*10} width={410-j*20} height={410-j*20} rx={3+j*4} transform={'rotate('+(j*7)+' 270 270)'} key={j}/>)
          :i===1?Array.from({length:14},(_,j)=><ellipse cx="270" cy="270" rx={100+j*4} ry="235" transform={'rotate('+(j*180/14)+' 270 270)'} key={j}/>)
          :Array.from({length:20},(_,j)=><g key={j} transform={'rotate('+(j*18)+' 270 270)'}><path d="M270 270 Q320 155 270 39"/><circle cx="270" cy="39" r="4"/></g>)}
      </svg>
    </div>
    <h2 className="journey-title">{journeyWords[i].map((s,j)=><Words text={s} className={'journey-line journey-line-'+j} key={s}/>)}</h2>
    <p className="scene-description in-rise">{step.description}</p>
  </div>
}

function Toolkit() {
  const [active,setActive]=useState(0)
  const [name,tech,service]=skills[active]
  return <div className="toolkit-film">
    <p className="scene-kicker in-rise">What I work with</p>
    <h2 className="toolkit-film-title"><Words text="Toolkit."/></h2>
    <div className="toolkit-discipline" key={active}>
      <div className="toolkit-fan" aria-hidden="true">
        {tech.split(', ').map((item,i,items)=><div className="tool-card" key={item} style={{'--angle':((i-(items.length-1)/2)*11)+'deg','--offset':((i-(items.length-1)/2)*42)+'%','--order':i,'--card-tone':i%2===0?'#0d1010':'#d4bb8c','--card-ink':i%2===0?'#eae8e1':'#0d1010'} as CSSProperties}><span>{item}</span><small>{name}</small></div>)}
      </div>
      <p className="toolkit-text">{tech}</p><p className="toolkit-service">{service}</p>
    </div>
    <div className="toolkit-picks" role="group" aria-label="Technical disciplines">{skills.map(([n],i)=><button key={n} onClick={()=>setActive(i)} aria-pressed={active===i}>{n}</button>)}</div>
  </div>
}

function CaseStudy({project,onClose}:{project:Project;onClose:()=>void}) {
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{const dialog=ref.current!;dialog.showModal();return()=>{if(dialog.open)dialog.close()}},[])
  return <dialog ref={ref} className="case-dialog" aria-labelledby="case-name" onClose={onClose} onClick={e=>{if(e.target===ref.current)ref.current.close()}}>
    <div className="case-surface">
      <button className="case-close" onClick={()=>ref.current?.close()} aria-label="Close project">×</button>
      <Preview project={project}/>
      <div className="case-content">
        <p className="scene-kicker">{project.kind}</p>
        <h2 id="case-name">{project.name}</h2><p>{project.summary}</p>
        <h3>My contribution</h3><p>{project.contribution} {project.detail}</p>
        <p className="case-tech">{project.stack.join(' · ')}</p>
        <div className="case-links"><a className="filled" href={project.url} target="_blank" rel="noreferrer">Visit website</a><a href={project.repo} target="_blank" rel="noreferrer">GitHub</a></div>
      </div>
    </div>
  </dialog>
}

function ProjectFilm({index,open}:{index:number;open:(p:Project)=>void}) {
  const project=projects[index-6]
  return <div className={'project-film project-'+project.id}>
    <div className="project-wash" aria-hidden="true"/>
    <div className="project-film-top in-rise"><span>Selected projects</span><span>{project.kind}</span></div>
    <h2 className="project-film-title"><Words text={project.name}/></h2>
    <button className="film-preview" onClick={()=>open(project)} aria-haspopup="dialog" aria-label={'Open '+project.name}>
      <Preview project={project}/><span className="film-preview-button" aria-hidden="true">+</span>
    </button>
    <div className="project-film-info in-rise"><p>{project.summary}</p><span>{project.stack.join(' · ')}</span><button className="filled" onClick={()=>open(project)} aria-haspopup="dialog">View project</button></div>
  </div>
}
function Contact({go}:{go:(n:number)=>void}) {
  const [copied,setCopied]=useState(false)
  async function copy(){try{await navigator.clipboard.writeText(email);setCopied(true)}catch{window.location.href='mailto:'+email}}
  return <div className="contact-film">
    <p className="scene-kicker in-rise">Get in touch</p>
    <h2 className="contact-film-title"><Words text="Let’s"/><Words text="talk." className="serif-accent"/></h2>
    <div className="contact-film-links in-rise"><a href={'mailto:'+email}>{email}</a><div><button className="film-link" onClick={copy} aria-live="polite">{copied?'Copied!':'Copy email'}</button><a className="film-link" href={github} target="_blank" rel="noreferrer">GitHub</a></div></div>
    <button className="film-link contact-return" onClick={()=>go(0)}>Back to start</button>
  </div>
}

type Frame={active:number;previous:number|null;dir:number;serial:number}
export function FixedExperience(){
  const start=hashIndex()
  const [frame,setFrame]=useState<Frame>({active:start,previous:null,dir:1,serial:0})
  const current=useRef(start)
  const track=useRef<HTMLDivElement>(null)
  const motion=useRef(true)
  const [paused,setPaused]=useState(motionPreference)
  const [opened,setOpened]=useState<Project|null>(null)
  const [menu,setMenu]=useState(false)
  const lastWheel=useRef(0)
  const stageRef=useRef<HTMLDivElement>(null)
  const pick=useCallback((index:number)=>{
    const n=clamp(index)
    if(n===current.current)return
    const last=current.current
    current.current=n
    setFrame(old=>({active:n,previous:motion.current?last:null,dir:n>last?1:-1,serial:old.serial+1}))
    history.replaceState(null,'','#'+chapters[n].id)
  },[])
  const go=useCallback((index:number)=>{
    const n=clamp(index)
    setMenu(false)
    const target=track.current?.children[n] as HTMLElement|undefined
    if(target)window.scrollTo({top:target.offsetTop,behavior:'instant'})
    pick(n)
  },[pick])
  useLayoutEffect(()=>{
    motion.current=!paused
    if(paused)setFrame(old=>({...old,previous:null}))
  },[paused])
  useLayoutEffect(()=>{
    if(!track.current)return
    // Native scrolling is confined to an invisible snap track: every visible scene stays fixed.
    const init=track.current.children[current.current] as HTMLElement
    window.scrollTo({top:init.offsetTop,behavior:'instant'})
    let raf=0
    const scroll=()=>{
      if(raf)return
      raf=requestAnimationFrame(()=>{
        raf=0
        const step=track.current?.children[0] as HTMLElement|undefined
        if(step?.offsetHeight)pick(Math.round(window.scrollY/step.offsetHeight))
      })
    }
    const resize=()=>{const target=track.current?.children[current.current] as HTMLElement|undefined;if(target)window.scrollTo({top:target.offsetTop,behavior:'instant'})}
    const hash=()=>go(hashIndex())
    window.addEventListener('scroll',scroll,{passive:true})
    window.addEventListener('resize',resize,{passive:true})
    window.addEventListener('hashchange',hash)
    return()=>{window.removeEventListener('scroll',scroll);window.removeEventListener('resize',resize);window.removeEventListener('hashchange',hash);cancelAnimationFrame(raf)}
  },[pick,go])
  useEffect(()=>{
    const wheel=(e:WheelEvent)=>{
      if(e.ctrlKey||e.metaKey||document.querySelector('dialog[open]')||menu)return
      if(Math.abs(e.deltaY)<5||Math.abs(e.deltaX)>Math.abs(e.deltaY))return
      const target=e.target as HTMLElement|null
      const scrollable=target?.closest('.scene-scroll') as HTMLElement|null
      if(scrollable&&getComputedStyle(scrollable).overflowY==='auto'&&scrollable.scrollHeight>scrollable.clientHeight+6){
        if(e.deltaY>0&&scrollable.scrollTop+scrollable.clientHeight<scrollable.scrollHeight-3)return
        if(e.deltaY<0&&scrollable.scrollTop>3)return
      }
      e.preventDefault()
      const now=performance.now()
      if(now-lastWheel.current<Math.max(280,motion.current?610:220))return
      lastWheel.current=now
      go(current.current+(e.deltaY>0?1:-1))
    }
    const key=(e:KeyboardEvent)=>{
      if(document.querySelector('dialog[open]')||menu||e.ctrlKey||e.metaKey||e.altKey)return
      const target=e.target as HTMLElement
      if(target?.matches('button,a,input,textarea,select,[contenteditable]')||target?.closest('button,a'))return
      const dir=['ArrowDown','PageDown',' '].includes(e.key)?1:['ArrowUp','PageUp'].includes(e.key)?-1:0
      if(dir){e.preventDefault();go(current.current+dir)}
      else if(e.key==='Home'||e.key==='End'){e.preventDefault();go(e.key==='Home'?0:chapters.length-1)}
    }
    window.addEventListener('wheel',wheel,{passive:false})
    window.addEventListener('keydown',key)
    return()=>{window.removeEventListener('wheel',wheel);window.removeEventListener('keydown',key)}
  },[go,menu])
  useEffect(()=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)')
    const sync=()=>setPaused(media.matches)
    media.addEventListener('change',sync);return()=>media.removeEventListener('change',sync)
  },[])
  useEffect(()=>{
    if(frame.previous===null)return
    const timer=window.setTimeout(()=>setFrame(old=>({...old,previous:null})),760)
    return()=>clearTimeout(timer)
  },[frame.serial,frame.previous])
  useEffect(()=>{
    if(!opened&&!menu)return
    const previous=document.documentElement.style.overflow
    document.documentElement.style.overflow='hidden'
    return()=>{document.documentElement.style.overflow=previous}
  },[opened,menu])
  // Native touch scroll normally drives the snap track. If a fixed element prevents that
  // on a mobile browser, interpret its completed vertical swipe once.
  useEffect(()=>{
    const el=stageRef.current
    if(!el)return
    let x=0,y=0,scroll=0
    const begin=(e:TouchEvent)=>{x=e.touches[0].clientX;y=e.touches[0].clientY;scroll=window.scrollY}
    const end=(e:TouchEvent)=>{
      if(opened||menu)return
      const t=e.changedTouches[0],dy=t.clientY-y,dx=t.clientX-x
      if(Math.abs(dy)>55&&Math.abs(dy)>Math.abs(dx)*1.35&&Math.abs(window.scrollY-scroll)<16)go(current.current+(dy<0?1:-1))
    }
    el.addEventListener('touchstart',begin,{passive:true});el.addEventListener('touchend',end,{passive:true})
    return()=>{el.removeEventListener('touchstart',begin);el.removeEventListener('touchend',end)}
  },[go,opened,menu])
  function scene(index:number,leaving:boolean){
    return <section key={leaving?'old-'+frame.serial:'new-'+frame.serial} className={'film-scene theme-'+chapters[index].theme+(leaving?' scene-leaving':' scene-entering')+(frame.dir<0?' reverse':'')} aria-hidden={leaving} inert={leaving}>
      <div className="scene-scroll">
        {index===0?<Identity go={go}/>:index===1?<Statement/>:index<=4?<Journey index={index}/>:index===5?<Toolkit/>:index<=8?<ProjectFilm index={index} open={setOpened}/>:<Contact go={go}/>}
      </div>
    </section>
  }
  const chapter=chapters[frame.active]
  return <div className={'experience'+(paused?' motion-off':'')}>
    <div className="scroll-track" ref={track} aria-hidden="true">{chapters.map(c=><div className="scroll-step" id={c.id} key={c.id}/>)}</div>
    <div className={'fixed-stage chrome-'+chapter.theme} ref={stageRef}>
      {frame.previous!==null&&scene(frame.previous,true)}
      {scene(frame.active,false)}
      <header className="film-header">
        <button className="film-logo" aria-label="Back to home" onClick={()=>go(0)}><Monogram/></button>
        <nav className="film-nav" aria-label="Main navigation">{nav.map(([name,i])=><a key={name} href={'#'+chapters[i].id} aria-current={chapters[i].group===chapter.group?'page':undefined} onClick={e=>{e.preventDefault();go(i)}}>{name}</a>)}</nav>
        <div className="film-header-right"><button className="film-link contact-nav" onClick={()=>go(9)}>Let’s talk</button><button className="film-menu" onClick={()=>setMenu(!menu)} aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu}><span/><span/></button></div>
      </header>
      {menu&&<div className="film-menu-panel"><nav aria-label="Mobile navigation">{nav.map(([name,i])=><a key={name} href={'#'+chapters[i].id} onClick={e=>{e.preventDefault();go(i)}}>{name}</a>)}</nav></div>}
      <nav className="chapter-ticks" aria-label="Chapters">{chapters.map((c,i)=><button key={c.id} aria-label={c.title} aria-current={frame.active===i?'step':undefined} onClick={()=>go(i)}><i/></button>)}</nav>
      <footer className="film-footer">
        <span className="film-counter" aria-live="polite">{String(frame.active+1).padStart(2,'0')} <i/> {String(chapters.length).padStart(2,'0')}</span>
        <div className="film-instruction">{frame.active===0?'Scroll or swipe to explore':chapter.title}</div>
        <div className="film-controls">
          <button className="motion-button" onClick={()=>setPaused(!paused)} aria-label={paused?'Enable motion':'Pause motion'} title={paused?'Enable motion':'Pause motion'}>{paused?'▷':'Ⅱ'}</button>
          <button className="step-button" onClick={()=>go(frame.active-1)} disabled={frame.active===0} aria-label="Previous chapter">↑</button>
          <button className="step-button" onClick={()=>go(frame.active===chapters.length-1?0:frame.active+1)} aria-label={frame.active===chapters.length-1?'Back to beginning':'Next chapter'}>{frame.active===chapters.length-1?'↺':'↓'}</button>
        </div>
      </footer>
    </div>
    {opened&&<CaseStudy project={opened} onClose={()=>setOpened(null)}/>}
  </div>
}
