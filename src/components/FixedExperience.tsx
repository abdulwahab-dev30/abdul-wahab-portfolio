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
  {id:'client-work',title:'Confidential client work',group:'work',theme:'gold'},
  {id:'contact',title:'Contact',group:'contact',theme:'light'},
] as const
const nav = [['Home',0],['About',1],['Toolkit',5],['Work',6],['Contact',10]] as const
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
  return <div className="hero-film red-hero">
    <div className="red-hero-stage" aria-hidden="true">
      <div className="red-hero-panel"/>
      <div className="red-hero-rings"><i/><i/><i/></div>
      <svg className="hero-particles" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice">{Array.from({length:110},(_,i)=><circle key={i} cx={(i*137.508)%1000} cy={(i*97.703)%600} r={i%11===0?1.8:.65} opacity={.2+(i%5)*.13} style={{'--n':i%9} as CSSProperties}/>)}</svg>
      <div className="red-hero-name"><span className="name-half left-name"><Words text="AB"/></span><span className="name-half right-name"><Words text="DUL"/></span><span className="name-mobile"><Words text="ABDUL"/></span></div>
      <div className="red-hero-portrait"><img src="/hero-portrait-red.webp" fetchPriority="high" alt="" width="960" height="1280"/></div>
      <div className="red-hero-vignette"/>
      <div className="red-hero-frame"><i/><i/><i/><i/></div>
    </div>
    <div className="red-hero-top in-rise"><span>INDEPENDENT DEVELOPMENT<br/>PAKISTAN · REMOTE</span><span className="red-hero-status"><i/> FULL-STACK DEVELOPMENT</span></div>
    <div className="red-hero-content">
      <div className="red-hero-left">
        <p className="red-hero-label in-rise">01 / INTRODUCTION</p>
        <h1 className="red-hero-title"><span className="hero-real-name">Abdul Wahab</span><Words text="BUILD."/><Words text="CODE."/><Words text="CREATE." className="red-accent"/></h1>
        <p className="red-hero-role in-rise">FULL-STACK DEVELOPER <span> / </span> SENIOR BUBBLE.IO</p>
      </div>
      <div className="red-hero-right in-rise"><p>Engineering thoughtful digital products, from the interface to the systems behind it.</p><button className="red-hero-cta" onClick={()=>go(6)}>EXPLORE MY WORK <span>↗</span></button><button className="red-hero-about" onClick={()=>go(1)}>About me <span>→</span></button></div>
    </div>
  </div>
}

function OpeningSequence({onFinish}:{onFinish:()=>void}) {
  useEffect(()=>{
    const timer=window.setTimeout(onFinish,3100)
    const key=(e:KeyboardEvent)=>{if(e.key==='Escape'){e.preventDefault();onFinish()}}
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    const change=()=>{if(reduced.matches)onFinish()}
    window.addEventListener('keydown',key);reduced.addEventListener('change',change)
    return()=>{window.clearTimeout(timer);window.removeEventListener('keydown',key);reduced.removeEventListener('change',change)}
  },[onFinish])
  return <div className="opening-film" role="region" aria-label="Cinematic introduction">
    <div className="opening-ambient" aria-hidden="true">
      <div className="opening-beam"/>
      <div className="opening-halo"><i/><i/><i/></div>
      <div className="opening-silhouette"><img src="/hero-portrait-red.webp" fetchPriority="high" alt="" width="960" height="1280"/></div>
      <div className="opening-shade"/>
      <div className="opening-title"><span>ABDUL</span><span>WAHAB</span></div>
      <div className="opening-role">FULL-STACK <b>[DEVELOPER]</b></div>
      <div className="opening-logo">AW<span>.</span></div>
      <div className="opening-track"><i/></div>
    </div>
    <button className="opening-skip" onClick={onFinish}>Skip intro <span>↗</span></button>
  </div>
}

function Statement() {
  const [running,setRunning]=useState(false)
  return <div className={'code-experience'+(running?' code-running':'')}>
    <div className="code-grid" aria-hidden="true"/>
    <div className="code-intro">
      <p className="scene-kicker in-rise">The craft of development</p>
      <h2 className="code-title"><Words text="From logic"/><Words text="to experience." className="serif-accent"/></h2>
      <p className="code-description in-rise">Good development is invisible complexity. The interface is what people feel.</p>
    </div>
    <div className="code-playground developer-desk">
      <div className="desk-lamp" aria-hidden="true"><span/><i/><b/></div>
      <div className="desk-platform" aria-hidden="true"><i/><b/></div>
      <div className="code-editor monitor-screen" aria-label="Illustrative code for the interactive demo">
        <div className="code-topbar"><span className="code-lights"><i/><i/><i/></span><span>index.tsx</span><span>TypeScript</span></div>
        <div className="code-lines" aria-hidden="true">
          {[
            <><b>const</b> experience <i>=</i> {'{'}</>,
            <>  intent: <em>'human'</em>,</>,
            <>  logic: <em>'clean'</em>,</>,
            <>  motion: <em>'purposeful'</em>,</>,
            <>{'}'}</>,
            <><b>render</b>(experience);</>,
          ].map((line,n)=><div className="code-line" key={n} style={{'--line':n} as CSSProperties}><span className="code-number">{n+1}</span><code>{line}</code></div>)}
          <div className="code-terminal"><i/><span>{running?'experience rendered':'ready to render'}</span><b>✓</b></div>
        </div>
      </div>
      <div className="code-connector" aria-hidden="true"><span/><i>→</i><span/></div>
      <div className="code-output desk-output">
        <div className="output-top"><span>LIVE PREVIEW</span><span className="output-status">{running?'RENDERED':'INPUT'}</span></div>
        <div className="output-orbit" aria-hidden="true"><i/><i/><i/><i/><i/><i/><div className="output-core"><span>{running?'✓':'{}'}</span></div></div>
        <div className="output-copy"><span>{running?'Built to feel effortless.':'Logic becomes experience.'}</span><small>{running?'Interaction composed':'Awaiting execution'}</small></div>
      </div>
      <button className="run-demo" onClick={()=>setRunning(!running)} aria-pressed={running}><i>{running?'↺':'▶'}</i>{running?'Reset demo':'Run the experience'}</button>
    </div>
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

const skillShort=['No-code','Frontend','Mobile','Backend','Integrations','Deployment']
const skillHighlights=['Bubble · Webflow','React · TypeScript','Flutter · React Native','SQL · PostgreSQL','Stripe · APIs','Git · Vercel']
function Toolkit() {
  const [active,setActive]=useState(0)
  const [name,tech,service]=skills[active]
  return <div className="skill-matrix">
    <div className="skill-matrix-header">
      <div className="skill-matrix-intro"><p className="scene-kicker in-rise">Capabilities / Technical stack</p><h2 className="skill-matrix-title"><Words text="Built with"/><Words text="expertise." className="serif-accent"/></h2></div>
      <div className="senior-mark in-rise"><b>Senior</b><span>Bubble.io developer</span></div>
    </div>
    <div className="skill-matrix-content">
      <div className="matrix-categories" role="group" aria-label="Technical skill categories">{skills.map(([n],i)=><button key={n} className="matrix-choice" onClick={()=>setActive(i)} aria-pressed={active===i}><span className="matrix-number">0{i+1}</span><span><strong>{skillShort[i]}</strong><small>{skillHighlights[i]}</small></span><i aria-hidden="true">+</i></button>)}</div>
      <div className="matrix-panel" key={active}>
        <div className="matrix-panel-header"><span>Skillset</span><span>0{active+1} / 06</span></div>
        <h3>{name}</h3>
        <div className="matrix-skills">{tech.split(', ').map((t,i)=><div className={'matrix-tool'+(t==='Bubble.io'?' senior-tool':'')} key={t} style={{'--n':i} as CSSProperties}><span>{t}</span>{t==='Bubble.io'&&<small>Senior</small>}</div>)}</div>
        <p className="matrix-service">{service}</p>
      </div>
    </div>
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
        <div className="case-links">{project.url&&<a className="filled" href={project.url} target="_blank" rel="noreferrer">{project.urlLabel??"Visit website"}</a>}{project.repo&&<a href={project.repo} target="_blank" rel="noreferrer">GitHub</a>}</div>
      </div>
    </div>
  </dialog>
}

const projectCapabilities = {
  travel:['Tour discovery','Content management','WhatsApp enquiries'],
  finance:['Account tracking','CSV imports','Android experience'],
  leads:['Batch research','Public source tracking','CSV exports'],
  pulsekit:['HTTP testing','Webhook validation','Request history'],
  pinflow:['Image annotation','Task assignment','PDF reports'],
  namma:['UI redesign','Interface fixes','API troubleshooting'],
  lastseat:['Queue handoffs','Seat reservations','Concurrency simulation'],
  metalens:['Local processing','Metadata cleanup','Pixel verification'],
  autoqa:['Browser testing','API contracts','Evidence reports'],
} as const
function ProjectFilm({index,open,paused}:{index:number;open:(p:Project)=>void;paused:boolean}) {
  const project=projects[index-6]
  const [mode,setMode]=useState<'preview'|'engineering'>('preview')
  const [opening,setOpening]=useState(false)
  const doorTimeout=useRef<number|undefined>(undefined)
  useEffect(()=>()=>window.clearTimeout(doorTimeout.current),[])
  const enter=()=>{
    if(opening)return
    if(paused||motionPreference()){open(project);return}
    setOpening(true)
    doorTimeout.current=window.setTimeout(()=>{open(project);setOpening(false)},710)
  }
  const [front,...rest]=project.stack
  return <div className={'project-film case-film project-'+project.id}>
    <div className="project-wash" aria-hidden="true"/>
    <div className="case-film-header">
      <div className="case-kicker in-rise"><span>Selected work</span><span>0{index-5} / 03</span></div>
      <h2 className="case-film-title"><Words text={project.name}/></h2>
      <p className="case-film-kind in-rise">{project.kind} · Full-stack development</p>
    </div>
    <div className="case-film-stage">
      <div className="case-stage-tabs" role="group" aria-label="Project preview modes"><button aria-pressed={mode==='preview'} onClick={()=>setMode('preview')}>Experience</button><button aria-pressed={mode==='engineering'} onClick={()=>setMode('engineering')}>Engineering</button></div>
      {mode==='preview'?<button className={'case-film-preview project-doorway'+(opening?' door-opening':'')} aria-haspopup="dialog" onClick={enter} aria-label={'Open project door: '+project.name} aria-busy={opening}>
        <div className="door-world"><Preview project={project}/></div>
        <div className="door-jamb" aria-hidden="true">
          <span className="door-header">CASE FILE &nbsp; / &nbsp; 0{index-5}</span>
          <div className="door-slab left-door"><span className="door-inlay"/><span className="door-handle"/></div>
          <div className="door-slab right-door"><span className="door-inlay"/><span className="door-handle"/></div>
          <span className="door-seam"/>
        </div>
        <span className="door-caption"><span className="door-caption-small">THE PROJECT ARCHIVE</span><strong>0{index-5}</strong><span className="door-caption-name">{project.name}</span><span className="door-caption-action">Tap to enter <b>↗</b></span></span>
      </button>:
      <div className="engineering-view">
        <div className="engineering-board"><span className="engineering-title">Technical stack</span><div className="engineering-nodes"><div className="engineering-hub"><b>{front}</b><small>Frontend</small></div><span className="engineering-link"/><div className="engineering-children">{rest.map((tech,i)=><div className="engineering-node" style={{'--n':i} as CSSProperties} key={tech}><b>{tech}</b></div>)}</div></div><p>{project.contribution}</p></div>
      </div>}
    </div>
    <div className="case-film-bottom in-rise">
      <div className="case-film-summary">
        <div className="capabilities">{projectCapabilities[project.id].map(c=><span key={c}>{c}</span>)}</div>
        <p>{project.summary}</p>
      </div>
      <div className="case-film-actions"><button className="filled" onClick={mode==='preview'?enter:()=>open(project)} aria-haspopup="dialog" disabled={opening}>Case study</button><a href={project.url} target="_blank" rel="noreferrer" className="case-site-link">Visit site ↗</a></div>
    </div>
  </div>
}
function ConfidentialWork({go}:{go:(n:number)=>void}) {
  return <div className="confidential-film">
    <div className="confidential-copy">
      <p className="scene-kicker in-rise">Confidential client work</p>
      <h2 className="confidential-title"><Words text="Beyond the"/><Words text="public work." className="serif-accent"/></h2>
      <p className="confidential-description in-rise">Much of my professional development work is confidential, so I don’t publish client names, screenshots or proprietary details here.</p>
      <p className="confidential-detail in-rise">I’m happy to discuss my role, technical approach, and approved examples during an interview.</p>
      <button className="confidential-cta" onClick={()=>go(10)}>Let’s discuss my experience <span>↗</span></button>
    </div>
    <div className="confidential-visual" aria-hidden="true">
      <div className="confidential-document doc-back"/><div className="confidential-document doc-mid"/>
      <div className="confidential-document doc-front">
        <span className="document-heading">PRIVATE • CLIENT WORK</span>
        <svg viewBox="0 0 80 80" className="document-lock" fill="none"><rect x="14" y="34" width="52" height="39" rx="5" stroke="currentColor" strokeWidth="2"/><path d="M25 34V24a15 15 0 0 1 30 0v10" stroke="currentColor" strokeWidth="2"/><circle cx="40" cy="52" r="4" fill="currentColor"/><path d="M40 56v7" stroke="currentColor" strokeWidth="2"/></svg>
        <div className="document-bars"><i/><i/><i/></div>
        <span>DETAILS DISCUSSED WITH PERMISSION</span>
      </div>
    </div>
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
  const [intro,setIntro]=useState(()=>start===0&&!motionPreference())
  const finishIntro=useCallback(()=>setIntro(false),[])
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
      if(intro){e.preventDefault();return}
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
      if(intro)return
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
  },[go,menu,intro])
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
    if(!opened&&!menu&&!intro)return
    const previous=document.documentElement.style.overflow
    document.documentElement.style.overflow='hidden'
    return()=>{document.documentElement.style.overflow=previous}
  },[opened,menu,intro])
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
        {index===0?<Identity go={go}/>:index===1?<Statement/>:index<=4?<Journey index={index}/>:index===5?<Toolkit/>:index<=8?<ProjectFilm index={index} open={setOpened} paused={paused}/>:index===9?<ConfidentialWork go={go}/>:<Contact go={go}/>}
      </div>
    </section>
  }
  const chapter=chapters[frame.active]
  return <div className={'experience'+(paused?' motion-off':'')}>
    <div className="scroll-track" ref={track} aria-hidden="true">{chapters.map(c=><div className="scroll-step" id={c.id} key={c.id}/>)}</div>
    <div className={'fixed-stage chrome-'+chapter.theme} ref={stageRef} inert={intro}>
      {frame.previous!==null&&scene(frame.previous,true)}
      {scene(frame.active,false)}
      <header className="film-header">
        <button className="film-logo" aria-label="Back to home" onClick={()=>go(0)}><Monogram/></button>
        <nav className="film-nav" aria-label="Main navigation">{nav.map(([name,i])=><a key={name} href={'#'+chapters[i].id} aria-current={chapters[i].group===chapter.group?'page':undefined} onClick={e=>{e.preventDefault();go(i)}}>{name}</a>)}</nav>
        <div className="film-header-right"><button className="film-link contact-nav" onClick={()=>go(10)}>Let’s talk</button><button className="film-menu" onClick={()=>setMenu(!menu)} aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu}><span/><span/></button></div>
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
    {intro&&<OpeningSequence onFinish={finishIntro}/>}
    {opened&&<CaseStudy project={opened} onClose={()=>setOpened(null)}/>}
  </div>
}
